# gardaniels.com

The website of Gardaniel's, gardening and pool maintenance in Cartagena (Murcia). Plain static HTML and CSS, no build step, hosted on GitHub Pages.

## Layout

| Path | What |
| --- | --- |
| `content/contenido.md` | Every text on the site, in Spanish. Change copy here first. |
| `content/legal/` | Aviso legal, privacidad and cookies texts. |
| `assets/marca/` | The logo. |
| `propuestas/1`, `2`, `3` | Three design proposals. Once one is chosen it moves to the root and the others are deleted. |

Each proposal is self-contained: its own fonts, images, CSS and legal pages, relative links only, and no cookies or CDNs. Self-hosted Umami counts visits to the published previews. Photo credits are in each proposal's `CREDITOS.md`.

## Preview locally

```sh
python3 -m http.server -d propuestas/1 8000
```

## Apoya este proyecto

**Publicidad.** Los enlaces de alojamiento de abajo son enlaces de afiliado: si te registras con ellos, el autor recibe una comisión sin coste extra para ti.

- [Hostinger VPS](https://www.hostinger.com/vps-hosting?REFERRALCODE=ZETQINFOOMAB): 20 % de descuento en tu primer plan.
- [Railway](https://railway.com?referralCode=QfZlHJ): 20 $ de crédito inicial.

Todas las ofertas de afiliado y las formas de apoyar a GeiserX están en [geiserx.github.io/referrals](https://geiserx.github.io/referrals/).

[CashPilot](https://github.com/GeiserX/CashPilot) es un panel autoalojado que ejecuta aplicaciones de ingresos pasivos en el hardware que ya tienes. Lo que gana depende de tu país, tu proveedor de internet y tu hardware. Sus enlaces de registro son enlaces de referido que también apoyan estos proyectos.

Una estrella en GitHub ayuda a que otras personas encuentren el proyecto. También puedes apoyar el trabajo en [GitHub Sponsors](https://github.com/sponsors/geiserx), [Patreon](https://www.patreon.com/geiser) o [Buy Me a Coffee](https://www.buymeacoffee.com/geiser).

## License

Code under [MIT](LICENSE). The texts, the logo and photos of Gardaniel's work belong to Daniel Baños Martínez and are not covered by the licence. Third-party photos keep their own licence, listed in `CREDITOS.md`.
