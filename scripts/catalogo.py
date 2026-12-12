"""Lectura del catálogo para los scripts: un archivo JSON por propiedad en
src/propiedades/. Gemelo de src/_utils/catalogo.js (lo que usan las
plantillas): mismos valores por defecto y mismo orden, para que los scripts y
el sitio vean las propiedades exactamente igual.

    import catalogo
    props = catalogo.load_properties()
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "src", "propiedades")


def read_files():
    """[(nombre de archivo, propiedad)]. Un `slug` vacío toma el nombre del
    archivo (lo que crea el panel /admin)."""
    out = []
    for name in sorted(os.listdir(DIR)):
        if not name.endswith(".json"):
            continue
        try:
            with open(os.path.join(DIR, name), encoding="utf-8") as fh:
                data = json.load(fh)
        except json.JSONDecodeError as e:
            raise SystemExit(f"ERROR: src/propiedades/{name}: JSON inválido ({e})")
        if not str(data.get("slug") or "").strip():
            data["slug"] = name[: -len(".json")]
        out.append((name, data))
    return out


def _orden(p):
    o = p.get("orden")
    return o if isinstance(o, (int, float)) and not isinstance(o, bool) else 0


def ordenar(props):
    """Completa lo que una propiedad creada en el panel deja vacío y devuelve
    las propiedades en el orden del sitio: `orden` ascendente, luego
    `datePosted` más reciente, luego slug."""
    for p in props:
        if not str(p.get("filename") or "").strip() and str(p.get("codigo") or "").strip():
            p["filename"] = p["codigo"]
        if not str(p.get("folder") or "").strip():
            p["folder"] = f"propiedades/{p['slug']}"
    props = sorted(props, key=lambda p: p["slug"])
    props.sort(key=lambda p: str(p.get("datePosted") or ""), reverse=True)
    props.sort(key=_orden)
    return props


def load_properties():
    return ordenar([p for _, p in read_files()])
