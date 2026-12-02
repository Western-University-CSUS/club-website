"""Pydantic models describing the shape of our data."""
from pydantic import BaseModel


class NavLink(BaseModel):
    label: str
    href: str


class Hero(BaseModel):
    title: str
    subtitle: str
    button_label: str
    button_link: str
