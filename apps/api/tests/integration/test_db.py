from sqlalchemy import text

from app.db.session import get_db


async def test_db_connection():
    async for session in get_db():
        result = await session.execute(text("SELECT 1"))
        assert result.scalar() == 1
        break
