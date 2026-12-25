---
title: Mapmaking
description: Everything you need to know about creating, testing, and submitting maps to play on Warzone.
updated: 2026-12-25
---

This article covers everything you need to know about creating, testing, and submitting maps to play on Warzone.

## Introduction

Maps built for Warzone must be compatible with either Minecraft 1.8 or modern versions (such as 1.21.11). Warzone uses PvP Game Manager (PGM) to manage and run matches on these maps.

PGM requires every map folder to include a `map.xml` file, which contains the instructions for how a particular map should function on the server. This file defines the game mode, teams, kits, objectives, filters, kill rewards, and more.

### Additional Resources

- [PGM Documentation](https://pgm.dev/) - the most current documentation for PGM, covering its modules, features, and XML syntax. This is the best starting point for new mapmakers.
- [MCResourcePile](https://mcresourcepile.github.io/maps/pgm) - a collection of publicly downloadable PGM maps across multiple servers, including Warzone. Reviewing existing maps here is a great way to learn how to structure your first `map.xml` file.
- [Visual Studio Code](https://code.visualstudio.com/), [Sublime Text](https://www.sublimetext.com/), or [Notepad++](https://notepad-plus-plus.org/) - recommended programs for writing XML files, as they offer syntax highlighting, autocompletion, and other tools to help you create XML files for your maps. Windows users should avoid using the built-in Notepad program.
- Warzone `#mapmaking` channel - reach out on our Discord server for help with anything not covered on this page.

## Building

Warzone does not operate an official map making server, so you will need to use one of the following options to build your map:

- **Singleplayer** - while generally not recommended, you can build maps locally using a Superflat world with "The Void" preset, preconfigured gamerules, and mods such as [WorldEdit](https://modrinth.com/plugin/worldedit) and [Axiom (1.20+ only)](https://modrinth.com/mod/axiom).
- **Mapzone [(Discord invite)](https://discord.gg/j2crRzHdMN)** - Mapzone is a small server run by both current and ex-Warzone members.
- **OCC Mapmaker [(Website)](https://oc.tc/mapmaker)** - Operated by Overcast Community, Mapmaker supports both Minecraft 1.8 and modern versions with custom world management and standard building plugins. You must request a whitelist.
- **Stratus Anax [(Website)](https://stratus.network/anax)** - Similar to OCC Mapmaker, Anax offers building tools without requiring a whitelist, though it only supports Minecraft 1.8.

_Note: Warzone does not manage the servers listed above and is not responsible for map storage, server management, or player conduct on them. Please respect each server's rules and community._

## Testing a Map

Before submitting, we strongly recommend setting up a local Minecraft server with PGM to test your map and debug your `map.xml` file in a live environment. Follow the [PGM local server setup guide](https://pgm.dev/docs/guides/preparing/local-server-setup) to get started.

## Map Submission

Public map submissions are handled through the [Warzone PublicMaps GitHub repository](https://github.com/Warzone/PublicMaps). To submit your map, log into a GitHub account and navigate to `Issues -> New issue -> Map submission`, or go directly to our [map submission form](https://github.com/Warzone/PublicMaps/issues/new?template=01-map-submission.yaml).

Non-commercial maps, or maps used with explicit permission outside of a public license, are hosted in a restricted repository. For private submissions or modifications to existing privately hosted maps, please contact a Warzone Map Developer on Discord.

### Guidelines

To speed up the review process and improve your chances of acceptance, ensure your submission meets all of the following requirements:

- Your map is compatible with the versions used on Warzone, either Minecraft 1.8 or 1.21.11.
- Your map must have a valid `map.xml` file on the latest PGM proto version, a 290x246 `map.png` thumbnail, and [properly pruned chunks](https://pgm.dev/docs/guides/preparing/pruning-chunks).
- Your map has been thoroughly tested to meet Warzone's quality standards.
    - Because quality is somewhat subjective and varies depending on the game mode, exceptions may be granted in rare cases.
    - This includes designing your map to be completable in a reasonable manner, ensuring players do not encounter softlocks or game-breaking obstacles.
- You are the original author of the map, or you have explicit permission from the original authors to submit the map on their behalf.
- You are willing to iterate on and update your map in a timely manner based on feedback from map developers during the review process.
    - Map developers may also update your map directly, primarily to fix bugs and ensure compatibility with future PGM updates.
- You agree to release your map under the [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) license, which allows anyone to use, modify, and distribute your map for any purpose as long as proper credit is given.

Submissions that do not follow these guidelines will be rejected and may require major revisions before being reconsidered.