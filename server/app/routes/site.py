"""Site content routes (nav, hero)."""
import json
from pathlib import Path

from fastapi import APIRouter

from app.models import Hero, NavLink

router = APIRouter()

# server/app/routes/site.py -> up three folders -> server/data/site.json
SITE_FILE = Path(__file__).parent.parent.parent / "data" / "site.json"


def load_site():
    with open(SITE_FILE) as f:
        return json.load(f)


@router.get("/nav", response_model=list[NavLink])
def get_nav():
    return load_site()["nav"]


@router.get("/hero", response_model=Hero)
def get_hero():
    return load_site()["hero"]

