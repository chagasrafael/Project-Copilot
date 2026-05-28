from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any
from urllib import error, request


CONFIG_PATH = Path(__file__).with_name("gpt5.txt")


def parse_config(file_path: Path) -> tuple[str, str, list[str]]:
    text = file_path.read_text(encoding="utf-8")

    endpoint_match = re.search(r"^Endpoint de Teste:\s*(.+)$", text, re.MULTILINE)
    api_key_match = re.search(r"^API Key:\s*(.+)$", text, re.MULTILINE)
    models_match = re.search(r"^Modelos:\s*(.+)$", text, re.MULTILINE)

    if not endpoint_match or not api_key_match:
        raise ValueError("Nao foi possivel localizar endpoint e API key em gpt5.txt")

    models: list[str] = []
    if models_match:
        models = [item.strip() for item in re.split(r",| e ", models_match.group(1)) if item.strip()]

    return endpoint_match.group(1).strip(), api_key_match.group(1).strip(), models


def extract_text(payload: dict[str, Any]) -> str:
    if isinstance(payload.get("output_text"), str) and payload["output_text"].strip():
        return payload["output_text"].strip()

    output = payload.get("output")
    if not isinstance(output, list):
        return ""

    parts: list[str] = []
    for item in output:
        if not isinstance(item, dict):
            continue

        content = item.get("content")
        if not isinstance(content, list):
            continue

        for block in content:
            if not isinstance(block, dict):
                continue
            if isinstance(block.get("text"), str):
                parts.append(block["text"].strip())

    return "\n".join(part for part in parts if part)


def main() -> int:
    parser = argparse.ArgumentParser(description="Testa o endpoint Azure OpenAI definido em gpt5.txt")
    parser.add_argument("--config", default=str(CONFIG_PATH), help="Caminho do arquivo de configuracao")
    parser.add_argument("--model", help="Modelo a usar na chamada")
    parser.add_argument(
        "--prompt",
        default="Responda apenas com: OK",
        help="Prompt enviado para validar a resposta do endpoint",
    )
    args = parser.parse_args()

    config_path = Path(args.config)
    endpoint, api_key, models = parse_config(config_path)
    model = args.model or (models[-1] if models else "gpt-5.4-mini")

    body = {
        "model": model,
        "input": args.prompt,
        "max_output_tokens": 64,
    }

    req = request.Request(
        endpoint,
        data=json.dumps(body).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "api-key": api_key,
        },
        method="POST",
    )

    try:
        with request.urlopen(req, timeout=60) as response:
            raw = response.read().decode("utf-8")
            payload = json.loads(raw)
    except error.HTTPError as exc:
        details = exc.read().decode("utf-8", errors="replace")
        print(f"Falha HTTP {exc.code}: {details}", file=sys.stderr)
        return 1
    except Exception as exc:  # noqa: BLE001
        print(f"Falha ao chamar o endpoint: {exc}", file=sys.stderr)
        return 1

    text = extract_text(payload)

    print("Teste concluido com sucesso.")
    print(f"Modelo: {payload.get('model', model)}")
    print(f"Response ID: {payload.get('id', 'n/a')}")
    print(f"Resposta: {text or '[sem texto retornado]'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
