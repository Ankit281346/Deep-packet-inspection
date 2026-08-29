"""
DPI Engine — Python FastAPI Bridge Server
=========================================
Wraps the existing C++ dpi_simple.exe binary.
Does NOT modify any C++ code.

Runs on: http://localhost:8000
"""

import os
import re
import uuid
import asyncio
import subprocess
import tempfile
import shutil
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, Form, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import aiofiles

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

BASE_DIR = Path(__file__).parent.parent
DPI_BINARY = BASE_DIR / "dpi_simple.exe"

JOBS_DIR = Path(tempfile.gettempdir()) / "dpi_engine_jobs"
JOBS_DIR.mkdir(parents=True, exist_ok=True)

KNOWN_APPS = [
    "Unknown", "HTTP", "HTTPS", "DNS", "TLS", "QUIC",
    "Google", "Facebook", "YouTube", "Twitter/X", "Instagram",
    "Netflix", "Amazon", "Microsoft", "Apple", "WhatsApp",
    "Telegram", "TikTok", "Spotify", "Zoom", "Discord",
    "GitHub", "Cloudflare",
]

# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------

app = FastAPI(
    title="DPI Engine API",
    description="Bridge server wrapping the C++ DPI binary",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Output parsing
# ---------------------------------------------------------------------------

def parse_dpi_output(stdout: str, blocked_ips: list, blocked_apps: list, blocked_domains: list) -> dict:
    result = {
        "stats": {
            "total_packets": 0,
            "forwarded": 0,
            "dropped": 0,
            "active_flows": 0,
            "tcp_packets": 0,
            "udp_packets": 0,
        },
        "app_breakdown": [],
        "detected_domains": [],
        "blocked_rules": {
            "ips": blocked_ips,
            "apps": blocked_apps,
            "domains": blocked_domains,
        },
    }

    lines = stdout.splitlines()

    # --- Stats section ---
    stat_patterns = {
        "total_packets": r"Total Packets:\s+(\d+)",
        "forwarded": r"Forwarded:\s+(\d+)",
        "dropped": r"Dropped:\s+(\d+)",
        "active_flows": r"Active Flows:\s+(\d+)",
        "tcp_packets": r"TCP Packets:\s+(\d+)",
        "udp_packets": r"UDP Packets:\s+(\d+)",
    }
    for key, pattern in stat_patterns.items():
        m = re.search(pattern, stdout, re.IGNORECASE)
        if m:
            result["stats"][key] = int(m.group(1))

    # --- App breakdown section ---
    in_breakdown = False
    for line in lines:
        if "APPLICATION BREAKDOWN" in line:
            in_breakdown = True
            continue
        if in_breakdown:
            if "╚" in line or "[Detected" in line:
                in_breakdown = False
                continue
            clean = re.sub(r"[║╠╔╚╣╗╝═]", "", line).strip()
            if not clean:
                continue
            # Regex matching: "HTTPS 39 50.6% ##########" or "Twitter/X 3 3.9%"
            m = re.search(r"^([A-Za-z0-9/_-]+(?:\s+[A-Za-z0-9/_-]+)*)\s+(\d+)\s+([\d.]+)%", clean)
            if m:
                app_name = m.group(1).strip()
                count = int(m.group(2))
                pct = float(m.group(3))
                is_blocked = "BLOCKED" in clean or app_name in blocked_apps
                result["app_breakdown"].append({
                    "app": app_name,
                    "count": count,
                    "percentage": pct,
                    "blocked": is_blocked,
                })

    # --- Detected domains section ---
    for line in lines:
        m = re.match(r"\s+-\s+(.+?)\s+->\s+(.+)", line)
        if m:
            domain = m.group(1).strip()
            app_name = m.group(2).strip()
            result["detected_domains"].append({
                "domain": domain,
                "app": app_name,
            })

    result["app_breakdown"].sort(key=lambda x: x["count"], reverse=True)
    return result


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@app.get("/api/health")
async def health():
    binary_exists = DPI_BINARY.exists()
    return {
        "status": "ok",
        "binary": str(DPI_BINARY),
        "binary_found": binary_exists,
    }


@app.get("/api/apps")
async def list_apps():
    return {"apps": KNOWN_APPS}


@app.post("/api/analyze")
async def analyze(
    file: UploadFile = File(...),
    block_apps: Optional[str] = Form(default=""),
    block_ips: Optional[str] = Form(default=""),
    block_domains: Optional[str] = Form(default=""),
):
    if not DPI_BINARY.exists():
        raise HTTPException(
            status_code=503,
            detail=f"DPI binary not found at {DPI_BINARY}. Please build the C++ project first.",
        )

    filename = file.filename or "upload.pcap"
    if not filename.lower().endswith((".pcap", ".pcapng", ".cap")):
        raise HTTPException(
            status_code=400,
            detail="Only .pcap, .pcapng and .cap files are accepted.",
        )

    job_id = str(uuid.uuid4())
    job_dir = JOBS_DIR / job_id
    job_dir.mkdir(parents=True)

    input_path = job_dir / "input.pcap"
    output_path = job_dir / "output.pcap"

    try:
        async with aiofiles.open(input_path, "wb") as f:
            content = await file.read()
            await f.write(content)
    except Exception as e:
        shutil.rmtree(job_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Failed to save uploaded file: {e}")

    blocked_apps_list = [a.strip() for a in block_apps.split(",") if a.strip()]
    blocked_ips_list = [ip.strip() for ip in block_ips.split(",") if ip.strip()]
    blocked_domains_list = [d.strip() for d in block_domains.split(",") if d.strip()]

    cmd = [str(DPI_BINARY), str(input_path), str(output_path)]
    for app_name in blocked_apps_list:
        cmd += ["--block-app", app_name]
    for ip in blocked_ips_list:
        cmd += ["--block-ip", ip]
    for domain in blocked_domains_list:
        cmd += ["--block-domain", domain]

    try:
        proc = await asyncio.create_subprocess_exec(
            *cmd,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
            cwd=str(BASE_DIR),
        )
        stdout_bytes, stderr_bytes = await asyncio.wait_for(proc.communicate(), timeout=120)
    except asyncio.TimeoutError:
        shutil.rmtree(job_dir, ignore_errors=True)
        raise HTTPException(status_code=504, detail="DPI analysis timed out after 120 seconds.")
    except Exception as e:
        shutil.rmtree(job_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Failed to run DPI binary: {e}")

    stdout = stdout_bytes.decode("utf-8", errors="replace")
    stderr = stderr_bytes.decode("utf-8", errors="replace")

    if proc.returncode != 0:
        shutil.rmtree(job_dir, ignore_errors=True)
        raise HTTPException(
            status_code=422,
            detail=f"DPI engine returned error (code {proc.returncode}): {stderr or stdout}",
        )

    parsed = parse_dpi_output(
        stdout,
        blocked_ips=blocked_ips_list,
        blocked_apps=blocked_apps_list,
        blocked_domains=blocked_domains_list,
    )

    output_pcap_available = output_path.exists() and output_path.stat().st_size > 0

    return {
        "job_id": job_id,
        "stats": parsed["stats"],
        "app_breakdown": parsed["app_breakdown"],
        "detected_domains": parsed["detected_domains"],
        "blocked_rules": parsed["blocked_rules"],
        "output_pcap_available": output_pcap_available,
        "raw_output": stdout,
    }


@app.get("/api/download/{job_id}")
async def download(job_id: str):
    try:
        uuid.UUID(job_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid job ID.")

    output_path = JOBS_DIR / job_id / "output.pcap"
    if not output_path.exists():
        raise HTTPException(status_code=404, detail="Output file not found. Run analysis first.")

    return FileResponse(
        path=str(output_path),
        media_type="application/vnd.tcpdump.pcap",
        filename="filtered_output.pcap",
    )
