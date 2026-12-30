> [!CAUTION]
> These are generated test pages. They're only here to test a few things and will be removed in the future.

## Introduction

The Zone is alive. Not in the metaphorical way games usually mean it — where scripted events fire when you walk past a trigger — but in a deeper, more systemic sense. S.T.A.L.K.E.R.'s A-Life system is a persistent simulation that runs the entire game world independently of the player.

NPCs wake up, eat, patrol, trade, fight, migrate, and die — whether you're watching or not. The Zone has its own rhythms, and you're just another creature living in it.

> "The Zone doesn't wait for you. It has its own agenda."

This article explores how A-Life works under the hood: its smart terrains, its dual simulation model, and why it creates the kind of emergent stories that scripted games can only dream of.

## Smart terrains

At the heart of A-Life are smart terrains — designated areas on the map where NPCs can perform specific actions. Each smart terrain has a capacity, a set of jobs, and rules about who can use it.

### Terrain types

Smart terrains come in several flavours:

- Camps — where stalkers rest, eat, play guitar, and tell stories around campfires
- Guard posts — where faction members patrol and defend territory
- Quest locations — areas tied to specific missions or events
- Resource points — artifact spawns, stash locations, and trading posts

### NPC behaviour

When an NPC arrives at a smart terrain, they pick from the available jobs. A camp might offer: `sit_by_fire`, `play_guitar`, `patrol_perimeter`, or `sleep_in_tent`. The NPC evaluates which job suits their current state — tired stalkers sleep, alert ones patrol.

This is what gives each camp its feeling of life. You approach a campfire at night and find stalkers doing different things — not because an animator placed them there, but because the simulation assigned them jobs based on their internal state.

### Spawn logic

Smart terrains also control population. Each terrain has a `max_population` property and a respawn timer. When a terrain is below capacity, it generates new NPCs over time — but only if the terrain's faction still controls the area.

```
-- Example smart terrain config
smart_terrain = {
  name = "mil_camp_01",
  max_population = 8,
  respawn_timer = 3600,
  faction = "military",
  jobs = { "guard", "patrol", "rest" }
}
```

Hello, world!

## The simulation

A-Life divides the world into two modes of simulation, and understanding the difference is key to understanding why the Zone feels alive.

### Online vs offline

**Online mode**
- When a smart terrain is near the player (within the "online radius"), all NPCs are fully simulated — rendered, animated, and running their full AI routines. This is what you see.

**Offline mode**
- When a terrain is far from the player, NPCs are simulated abstractly. They still move between terrains, still fight each other, still die — but through simplified dice rolls rather than full physics. This is what you don't see, but can feel.

**The genius is in the transition. When you approach an area that was previously offline, the simulation seamlessly places NPCs in positions consistent with what happened while you were away. A faction war might have shifted territory. Stalkers might have migrated. Bodies might litter a path.**

### Combat rolls

Offline combat uses a simplified model based on:

1. Faction strength and numbers
2. Individual NPC rank and equipment
3. Terrain advantage (defenders get a bonus)
4. A random factor to keep outcomes unpredictable

> [!WARNING]
> Note: In modded versions like Anomaly, the offline combat system is significantly expanded with configurable lethality and faction aggression settings.

## Emergent stories

This is where A-Life transcends its technical implementation and becomes something magical. Because the simulation runs continuously, it creates stories that no designer scripted.

> **A story from the Zone**  
> I was heading to the Bar when I heard gunfire near the Army Warehouses. By the time I arrived, a squad of Freedom fighters had wiped out a Military patrol. They were looting the bodies. One of them had a rare SVD sniper rifle I'd been looking for. I had a choice: fight them for it, or trade. I chose to trade. Three hours later, I found that same Freedom squad dead near the Red Forest — killed by a chimera they couldn't have seen coming. The SVD was gone. The Zone giveth, and the Zone taketh away.

None of that was scripted. The military patrol was moving between smart terrains. Freedom was defending territory. The chimera was migrating. And I stumbled into the intersection of three independent systems.

## Modding A-Life

One of the most rewarding aspects of S.T.A.L.K.E.R.'s open architecture is the ability to modify A-Life behaviour. The system is configured through `.ltx` files and Lua scripts, making it accessible to modders.

Key files for A-Life modding:

File | Purpose
---- | -------
`alife.ltx` | Global simulation parameters
`smart_terrain.ltx` | Terrain definitions and jobs
`squad_descr.ltx` | Squad compositions by faction
`gulag_*.script` | Job logic scripts

## Conclusion

A-Life is what makes S.T.A.L.K.E.R. more than a shooter. It's a simulation of an ecosystem, and the player is just one creature in it. Every time you load a save, the Zone has moved on without you. Factions have shifted. NPCs have lived and died. The world doesn't pause when you're not looking.

That's what makes the Zone feel real. Not the graphics, not the scripting — but the knowledge that somewhere out there, a lone stalker is sitting by a campfire, playing guitar, while a bloodsucker creeps through the tall grass behind him.

And neither of them knows you exist.

## Comments
<!-- COMMENTS -->