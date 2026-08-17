# Test "unit" : ne touche a aucune ressource externe (pas de vraie base, pas
# de reseau) - TestClient simule les requetes HTTP directement en memoire.
from fastapi.testclient import TestClient

from app.main import app


def test_health():
    # Le "with" declenche le lifespan de l'app (voir app/main.py.jinja) au
    # meme titre qu'un vrai demarrage, donc get_settings() est bien appele ici.
    with TestClient(app) as client:
        response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
