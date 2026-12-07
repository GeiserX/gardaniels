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

## Herramientas y descuentos útiles

Si quieres publicar una web estática como esta fuera de GitHub Pages:

- **[Hostinger VPS](https://www.hostinger.com/vps-hosting?REFERRALCODE=ZETQINFOOMAB)** — un servidor Linux donde alojar una web como esta; **hasta un 20 % de descuento** en tu primer plan de 12 meses o más para nuevos clientes (código `ZETQINFOOMAB`).
- **[CashPilot](https://github.com/GeiserX/CashPilot)** — otro proyecto del mismo autor: un panel autoalojado que pone a trabajar el hardware que tienes parado en casa.
- Más herramientas y descuentos de los proyectos de GeiserX: **[geiserx.github.io/referrals](https://geiserx.github.io/referrals/)**.

<sub>Algunos enlaces anteriores pueden ser enlaces de afiliado: si los usas, el autor puede recibir una pequeña comisión sin coste extra para ti, lo que ayuda a mantener este proyecto. Apoyo directo: [GitHub Sponsors](https://github.com/sponsors/geiserx) · [Buy Me a Coffee](https://www.buymeacoffee.com/geiser).</sub>

## License

Code under [MIT](LICENSE). The texts, the logo and photos of Gardaniel's work belong to Daniel Baños Martínez and are not covered by the licence. Third-party photos keep their own licence, listed in `CREDITOS.md`.
