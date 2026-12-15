# Grechka World for RimWorld 1.7 — a 113-mod colony pack

[Сямыч Play](https://www.youtube.com/@Syamich) · [Русский](https://nikitakashin.github.io/ru/rimworld-grechka-world/index.md)

How a joke about porridge turned into a 113-mod RimWorld pack. Here’s where your first 100 steel goes and why the storage network needs two kinds of wiring.

[Open the Telegram post ↗](https://t.me/syamich3912/823)

## Where to get the modpack

There are two links in [my Telegram post](https://t.me/syamich3912/823). For the full pack, follow the second one, on the line that mentions 113 mods. It opens the message with the archive in a group chat.

The first link takes you to [my source code on GitHub](https://github.com/nikitakashin/syamich-grechka-mod). You can check the load order in ModsConfig.xml in the [Grechka World profile](https://github.com/nikitakashin/syamich-grechka-mod/tree/main/profiles/GrechkaWorld). That profile has Royalty, Ideology and Biotech enabled. Check your expansions before starting.

> Start a new colony with a separate mod setup. Back up your save and ModsConfig.xml before trying an existing colony. The GitHub source ZIP leaves out compiled DLLs and third-party mods.

## Why name a mod after buckwheat?

I wanted to name my IndustrialCraft add-on after myself. My surname is Kashin, which sounds like the Russian word for porridge, kasha. My favourite kind is grechka. Buckwheat.

Somehow this led to a Minecraft mod where you dug buckwheat out of a river with a shovel and mixed it with uranium to make fuel. I told [the original story in Russian](https://t.me/syamich3912/822).

More than a decade later I brought the name back for RimWorld. There’s a particular moment I love in technical Minecraft. You finish making a component by hand, look at the next recipe and realise you need forty more. Time to build a factory.

## Where your first 100 steel goes

Open the Grechka World quest book. The first two milestones ask you to stockpile 40 steel and then 80. Mining, trading and starting supplies all count. The book leaves the steel in your colony, so the first 40 counts towards the next goal too.

1. Reach 80 steel and collect the four regular components from the second quest. Get another 20 steel while you’re at it.
2. Have a colonist with Crafting 4 make a basic T1 casing at a crafting spot. It costs 40 steel and two components.
3. Use the casing, the remaining 60 steel and two components to build a T1 assembly bench. Now you can produce components in batches.

The quest for 30 rice is optional. You can get the workshop running while the first crop grows.

## Why won’t the network see my disk?

Grechka Storage uses two networks. Underground quartz cable carries the signal. You also need a separate power line. Connect a controller to a 1×1 disk drive, then install a disk through the controller. Deposit two different items and make sure you can retrieve both.

Each disk has a capacity limit and 63 slots for distinct item types. If the network still accepts steel but refuses a brand new item, check the type counter. A second disk gives you more slots.

When you unlock autocrafting, put the crafter next to the benches. It visits each in turn. If four benches are waiting on one crafter, a second one can take on work in parallel. Upgrading the crafter improves its speed. The production bonuses come from the bench itself.

## Beyond the workshop

I like to leave room next to the workshop for the next four industrial tiers. Once components are rolling off the line you can also branch out. Grechka Drones adds rescue and caravan drones, while Grechka Treasures lets you hunt for gems and turn them into jewellery.

## Assembly benches

All five benches take up a 3×1 footprint. Leave room for a worker and run a power line for T2. Recipes throughout this guide list base costs before production bonuses.

### Basic assembly bench

![Basic assembly bench](https://nikitakashin.github.io/play-assets/grechka/bench-1.png)

**T1 · no electricity**

A colonist with Crafting 4 can turn 60 steel into five components in one batch. Budget 160 steel to cover the housing, the bench and that first batch.

### Advanced assembly bench

![Advanced assembly bench](https://nikitakashin.github.io/play-assets/grechka/bench-2.png)

**T2 · 350 W · speed ×2**

Set aside a T2 housing, 60 steel, two components and two advanced components. To make the housing on T1, combine a basic housing with 20 steel, 10 plasteel and two more advanced components.

### Mecha workbench (T3)

![Mecha workbench (T3)](https://nikitakashin.github.io/play-assets/grechka/bench-3.png)

**T3 · 840 W · speed ×5**

Build it with a mecha-housing, two mecha-components, 40 plasteel and 10 uranium. The 20% output bonus on regular products carries over between batches.

### Archo workbench (T4)

![Archo workbench (T4)](https://nikitakashin.github.io/play-assets/grechka/bench-4.png)

**T4 · 2,800 W · speed ×15**

Use an archotech housing, two archotech components and 60 plasteel. Eligible recipes use 35% less material and yield 50% more. This is a good place to make supplies for T5.

### Grechka workbench (T5)

![Grechka workbench (T5)](https://nikitakashin.github.io/play-assets/grechka/bench-5.png)

**T5 · 11,200 W · speed ×60**

Combine a Grechka housing, two Grechka components and 80 plasteel. Regular products get double output. A single bench draws as much power as four T4 benches.

## Storage and autocrafting

Start with a controller, a rack and a single disk. The two buildings draw 520 W together. Adding a T3 crafter brings the total to 1,020 W.

### Network power

This covers the controller, drives and crafters. Add power for connected production benches separately.

### Quartz processor

![Quartz processor](https://nikitakashin.github.io/play-assets/grechka/processor.png)

**Yield · 2 processors**

Combine a printed quartz circuit, a printed silicon element and a component. The resulting pair covers both the 1K memory cell and the disk that uses it.

### Storage controller

![Storage controller](https://nikitakashin.github.io/play-assets/grechka/controller.png)

**1×1 · 400 W**

Connect the controller to power and run a separate quartz cable to the disk rack. Set filters and priorities independently for regular and freezing disks.

### Storage disk rack

![Storage disk rack](https://nikitakashin.github.io/play-assets/grechka/rack.png)

**10 slots · 120 W**

Use 60 steel, an advanced component, two quartz processors, a silver processor and a gold processor. Moving the rack keeps the disks inside. Deconstruction returns them intact.

### Storage disk 1K

![Storage disk 1K](https://nikitakashin.github.io/play-assets/grechka/disk-1k.png)

**1,024 bytes · 63 types**

Make a 1K memory cell with 10 steel and one processor each of quartz and silver. Add 10 more steel and another quartz processor to finish the disk. Destroying it also destroys its contents.

### Freezing disk 1K

![Freezing disk 1K](https://nikitakashin.github.io/play-assets/grechka/frozen-1k.png)

**1,024 bytes · 63 types**

Combine a 1K cell, 10 steel and a quartz processor with 5 uranium and two gold processors. Food stays frozen even when you remove the disk and take it on a caravan.

### Mecha storage crafter (T3)

![Mecha storage crafter (T3)](https://nikitakashin.github.io/play-assets/grechka/crafter-3.png)

**500 W · skill 12**

Put up to four workstations around the crafter. It retrieves materials from the network and returns finished goods. Each cycle serves a single workstation before moving on to the next.

## Solar power

Every panel in the main line occupies 4×4 tiles. Pack up the previous panel for each upgrade. Keep backup power for the night until you reach S5.

### Reinforced solar panel

![Reinforced solar panel](https://nikitakashin.github.io/play-assets/grechka/solar-1.png)

**S1 · up to 6 kW**

Start with a packed standard solar panel. Add one T2 housing, two advanced components and eight improved solar cells. Output falls to zero at night.

### Multilayer solar panel

![Multilayer solar panel](https://nikitakashin.github.io/play-assets/grechka/solar-2.png)

**S2 · up to 18 kW**

Upgrade S1 with two advanced components, 16 improved solar cells and 20 plasteel. Peak output triples without taking up another tile.

### Mechanite solar panel

![Mechanite solar panel](https://nikitakashin.github.io/play-assets/grechka/solar-3.png)

**S3 · up to 72 kW**

Add two mecha-components, 16 mechanite solar cells, 20 plasteel and 10 mechanites to S2. In full sunlight the new panel delivers four times the output of S2.

### Mechanite solar array

![Mechanite solar array](https://nikitakashin.github.io/play-assets/grechka/solar-4.png)

**S4 · up to 576 kW**

The array takes S3, two mecha-components, 24 mechanite solar cells and 40 plasteel. It’s the last panel in the main line to stop generating at night.

### Archotech solar panel

![Archotech solar panel](https://nikitakashin.github.io/play-assets/grechka/solar-5.png)

**S5 · up to 4,608 kW**

Add two archotech components, 24 archotech solar cells, 30 plasteel and 10 archotech substrate to S4. Overnight the panel keeps a quarter of its output, or 1,152 kW.

### Grechka sun

![Grechka sun](https://nikitakashin.github.io/play-assets/grechka/solar-6.png)

**S6 · 55,296 kW**

The final upgrade uses S5, two Grechka components, 32 Grechka solar cells, 40 plasteel and 10 Grechka concentrate. Output stays at full power around the clock.

## Farming without sun lamps

Each unit occupies one tile. With power, plants grow without sun lamps or nutrient solution. Colonists still have to sow and harvest. Growth multipliers assume the same temperature and growing conditions.

### Mechaponics (T3)

![Mechaponics (T3)](https://nikitakashin.github.io/play-assets/grechka/farm-3.png)

**500 W · growth ×5**

Build it with a mecha-housing, two mecha-components, 30 plasteel and 10 mechanites. A power cut pauses growth without damaging the plant.

### Archo mechaponics (T4)

![Archo mechaponics (T4)](https://nikitakashin.github.io/play-assets/grechka/farm-4.png)

**3,000 W · growth ×20**

Pack up T3 and add two archotech components, 40 plasteel and six archotech substrate. You get four times the growth rate of T3 on the same tile, at six times the power draw.

### Grechka mechaponics (T5)

![Grechka mechaponics (T5)](https://nikitakashin.github.io/play-assets/grechka/farm-5.png)

**10,000 W · growth ×50**

Combine a packed T4 with two Grechka components, 60 plasteel and eight Grechka concentrate. If mature crops sit unharvested, check the work priorities of your growers.

## Rescue and caravan drones

Each dock comes with its own drone. The wattage below refers to the dock. Travelling caravan drones convert food into energy. A full charge holds two units of nutrition and lasts one day.

### Rescue drone T1

![Rescue drone T1](https://nikitakashin.github.io/play-assets/grechka/rescue.png)

**Dock · 250 W**

The dock takes 100 steel and three components. The drone puts out fires with foam and carries injured colonists to medical beds. Set aside beds for patients before its first call.

### Caravan drone T1

![Caravan drone T1](https://nikitakashin.github.io/play-assets/grechka/caravan-1.png)

**50 kg · 250 W dock**

Build the dock with 100 steel and three components. The drone hauls and recharges at home. On a caravan it carries 50 kg and stays paired with its dock.

### Mecha caravan drone (T3)

![Mecha caravan drone (T3)](https://nikitakashin.github.io/play-assets/grechka/caravan-3.png)

**150 kg · 650 W dock**

The dock needs 150 steel, five components, one advanced component and 20 plasteel. One T3 has the capacity of three T1 drones while using a single drone’s daily food allowance.

### Grechka caravan drone (T5)

![Grechka caravan drone (T5)](https://nikitakashin.github.io/play-assets/grechka/caravan-5.png)

**250 kg · 1,500 W dock**

Use 200 steel, seven components, two advanced components and 40 plasteel for the dock. If the drone runs out of charge, it stops working but keeps its cargo.

## What to make with diamonds

Keep a rare monolith intact for a statue or saw it into gemstones. One sawn monolith yields enough diamonds for a throne and two lamps.

### Jeweler's bench

![Jeweler's bench](https://nikitakashin.github.io/play-assets/grechka/jewelers-bench.png)

**3×1 · no electricity**

Build the bench with 100 steel and 60 wood. After researching jewelcraft, set a colonist with Crafting 4 to work on the “Cut any gem” bill. Use the bill filter to select the stones you want.

### Brilliant-cut diamond

![Brilliant-cut diamond](https://nikitakashin.github.io/play-assets/grechka/diamond.png)

**Cutting · 1 to 1**

One uncut diamond yields one brilliant-cut diamond. You can also cut rubies, sapphires, emeralds, amethysts and topazes. Monoliths have a separate bill at the bench.

### Diamond monolith

![Diamond monolith](https://nikitakashin.github.io/play-assets/grechka/monolith.png)

**Sawing · 30 diamonds**

Look for a monolith on expeditions or buy one from a rare goods trader. Save the whole crystal for a statue. To furnish a throne room with seating and lamps, saw it at the jeweler’s bench.

### Diamond statue

![Diamond statue](https://nikitakashin.github.io/play-assets/grechka/statue.png)

**Beauty · 500**

An artist carves this statue at the jeweler’s bench using one intact monolith and 80 gold. The finished sculpture weighs 55 kg. Leave room to install it.

### Diamond throne

![Diamond throne](https://nikitakashin.github.io/play-assets/grechka/throne.png)

**Beauty · 140**

Build it with 18 brilliant-cut diamonds, 80 gold, 20 cloth and 40 steel. With Royalty it counts as a grand throne and can be assigned to a titled colonist.

### Diamond lamp

![Diamond lamp](https://nikitakashin.github.io/play-assets/grechka/lamp.png)

**20 W · beauty 65**

Each lamp needs six brilliant-cut diamonds, 10 gold, 20 steel and one component. A batch of 30 diamonds leaves exactly 12 for two lamps once you’ve built the throne.

Recipes, stats and images come from the Grechka World mods for RimWorld 1.7. Values may change with mod updates.

[Minecraft · ATM11 To the Sky](https://nikitakashin.github.io/en/atm11-to-the-sky/index.md)
