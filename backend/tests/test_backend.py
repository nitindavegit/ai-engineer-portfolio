import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://ai-engineer-studio-4.preview.emergentagent.com").rstrip("/")


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


class TestHealth:
    def test_root(self, api):
        r = api.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert r.json().get("message") == "Hello World"


class TestStatus:
    def test_create_and_get(self, api):
        r = api.post(f"{BASE_URL}/api/status", json={"client_name": "TEST_pytest"})
        assert r.status_code == 200
        data = r.json()
        assert data["client_name"] == "TEST_pytest"
        assert "id" in data

        r2 = api.get(f"{BASE_URL}/api/status")
        assert r2.status_code == 200
        assert any(c["id"] == data["id"] for c in r2.json())


class TestContact:
    def test_contact_valid(self, api):
        r = api.post(f"{BASE_URL}/api/contact", json={
            "name": "TEST_Pytest User",
            "email": "test_pytest@example.com",
            "message": "This is a test message from automated pytest."
        })
        # Could be 200 (email sent or paused) — either should succeed route-wise
        assert r.status_code in (200, 503), f"Unexpected: {r.status_code} {r.text}"
        if r.status_code == 200:
            assert r.json().get("status") == "success"

    def test_contact_invalid_email(self, api):
        r = api.post(f"{BASE_URL}/api/contact", json={
            "name": "x", "email": "not-an-email", "message": "hi"
        })
        assert r.status_code == 422

    def test_contact_missing_fields(self, api):
        r = api.post(f"{BASE_URL}/api/contact", json={"name": "x"})
        assert r.status_code == 422
