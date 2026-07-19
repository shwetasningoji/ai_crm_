from sqlalchemy import Column, Integer, String
from .database import Base


class HCP(Base):
    __tablename__ = "hcps"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    specialization = Column(String)
    hospital = Column(String)


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp = Column(String)
    interaction_type = Column(String)

    date = Column(String)
    time = Column(String)

    attendees = Column(String)

    topics_discussed = Column(String)

    materials_shared = Column(String)

    samples_distributed = Column(String)

    sentiment = Column(String)

    outcomes = Column(String)

    follow_up = Column(String)

    summary = Column(String)