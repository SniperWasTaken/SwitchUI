import os
import requests
from typing import List, Optional, Dict, Any

class AudioAIStudioClient:
    def __init__(self, base_url: Optional[str] = None, api_key: Optional[str] = None):
        self.base_url = base_url or os.environ.get("API_BASE_URL", "http://localhost:4000")
        self.api_key = api_key or os.environ.get("DEFAULT_API_KEY")

    def _headers(self) -> Dict[str, str]:
        headers = {}
        if self.api_key:
            headers["x-api-key"] = self.api_key
        return headers

    def list_voices(self) -> Dict[str, Any]:
        r = requests.get(f"{self.base_url}/v1/voices", headers=self._headers())
        r.raise_for_status()
        return r.json()

    def tts(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        r = requests.post(f"{self.base_url}/v1/tts", headers={**self._headers(), "content-type": "application/json"}, json=payload)
        r.raise_for_status()
        return r.json()

    def stt_from_file(self, filepath: str) -> Dict[str, Any]:
        with open(filepath, "rb") as f:
            files = {"file": (os.path.basename(filepath), f)}
            r = requests.post(f"{self.base_url}/v1/stt", headers=self._headers(), files=files)
            r.raise_for_status()
            return r.json()

    def clone_voice_instant(self, samples_base64: List[str], name: Optional[str] = None, language: Optional[str] = None) -> Dict[str, Any]:
        payload = {"mode": "instant", "samples": samples_base64}
        if name: payload["name"] = name
        if language: payload["language"] = language
        r = requests.post(f"{self.base_url}/v1/voices/clone", headers={**self._headers(), "content-type": "application/json"}, json=payload)
        r.raise_for_status()
        return r.json()
