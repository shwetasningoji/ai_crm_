from app.database.database import Base, engine

# Import all models so SQLAlchemy knows about them
from app.database.models import HCP, Interaction

print("Creating tables...")

Base.metadata.create_all(bind=engine)

print("✅ Tables Created Successfully")