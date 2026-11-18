---
status: accepted
---

# The Instagram news feed is an accepted exception to ADR 0001

The "Actualités" page shows ANA's Instagram posts through a third-party embed rather than a build-time fetch rendered in our own markup, because it needs no Instagram professional account, API token or scheduled rebuild. This knowingly breaks the WCAG 2.2 AA requirement of [ADR 0001](./0001-wcag-aa-hard-requirement.md) for that one component only; every other page stays fully compliant. The site's Déclaration d'accessibilité must therefore declare the site "partiellement conforme" and list the feed as a non-conformity, and the feed must always be accompanied by a plain link to the Instagram profile as the accessible alternative.

## Consequences

Replacing the embed with a build-time fetch (Instagram Graph API, or a JSON feed service such as Behold) is the expected path back to full compliance.
