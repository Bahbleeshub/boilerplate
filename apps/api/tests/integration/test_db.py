# Test "integration" (par opposition a "unit") : celui-ci se connecte pour de
# vrai a une base Postgres. Il faut donc que le service DB tourne (Docker
# Compose) et que les variables POSTGRES_* de .env soient valides pour que ce
# test passe.
from sqlalchemy import text

from app.db.session import get_db


async def test_db_connection():
    # get_db() est un generateur (voir app/db/session.py) : on itere dessus
    # comme le ferait FastAPI via Depends(get_db), puis on "break" tout de
    # suite apres avoir recupere la session, car un seul essai suffit ici.
    async for session in get_db():
        result = await session.execute(text("SELECT 1"))
        assert result.scalar() == 1
        break
