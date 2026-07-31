# Payments Hot Agent Skill

Open-source, read-only access to evidence-linked cross-border payments intelligence from [Payments Hot](https://pmthot.com).

The skill works with Codex, Claude Code, and other agents that can read a `SKILL.md` file and make HTTPS requests. It does not provide publishing, editing, or deletion access.

## Install without writing a command

Copy the paragraph below into Codex or Claude Code:

> Install the Payments Hot Intelligence Skill from https://github.com/AuroraBarista/payments-hot-agent-skill. Read README.md and SKILL.md first and confirm that it is a public, read-only payments intelligence tool. Install it in your skills directory, load https://pmthot.com/api/openapi, and test it by generating today's most important cross-border payments action brief. The answer must retain the source, publication date, evidence type, and original URL. Do not edit or publish any Payments Hot content.

The agent may ask for permission before downloading files or writing to its local skills directory. That is expected and protects the user.

## Manual installation

If an agent cannot install skills itself, download this repository and copy `SKILL.md` into the agent's local skills directory.

## What it can do

- Generate operator or investor payment briefs.
- Search official and independently reported payment signals.
- Filter by date, topic, entity, source origin, and evidence type.
- Open evidence-linked Markdown source records.
- Retrieve company intelligence records.

## Public endpoints

- `GET https://pmthot.com/api/agent/brief`
- `GET https://pmthot.com/api/items`
- `GET https://pmthot.com/api/items/{id}/markdown`
- `GET https://pmthot.com/api/companies`
- `GET https://pmthot.com/api/companies/{slug}`
- `GET https://pmthot.com/api/openapi`

## Evidence language

- **Official first-party source (A1):** a company, regulator, public institution, or other original publisher.
- **Trusted independent report (B1):** independently published reporting retained with its original link and date.
- **Specialist industry signal (B2):** useful specialist context that should be handled with more caution.

The plain-language label should be shown first. The A1/B1/B2 code is useful metadata, not a quality score.

## Safety

- Read-only public API access.
- No credentials are required.
- No ability to edit Payments Hot editorial records.
- Never invent a source, date, figure, quotation, or evidence type.
- Keep source facts separate from agent inference.

## License

MIT. See [LICENSE](LICENSE).
