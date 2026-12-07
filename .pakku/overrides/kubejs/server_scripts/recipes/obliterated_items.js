ServerEvents.recipes(event => {
  event.replaceInput({}, 'minecraft:chest', '#c:chests')
  event.replaceInput({}, 'minecraft:barrel', '#c:barrels')

  event.remove({ id: 'sophisticatedstorage:oak_chest_from_vanilla_chest' })
  event.remove({ id: 'sophisticatedstorage:spruce_barrel_from_vanilla_barrel' })

  const vanillaCopperGear = [
    'copper_shovel',
    'copper_pickaxe',
    'copper_axe',
    'copper_hoe',
    'copper_sword',
    'copper_helmet',
    'copper_chestplate',
    'copper_leggings',
    'copper_boots'
  ]

  // Rebuild VanillaBackport's copper gear recycling recipes without obliterated items.
  event.remove({ id: 'minecraft:copper_nugget_from_smelting' })
  event.remove({ id: 'minecraft:copper_nugget_from_blasting' })

  const remainingVanillaCopperGear = [
    'minecraft:copper_spear',
    'minecraft:copper_horse_armor',
    'minecraft:copper_nautilus_armor'
  ]

  event.smelting('minecraft:copper_nugget', remainingVanillaCopperGear)
    .xp(0.1)
    .cookingTime(200)
    .id('minecraft:copper_nugget_from_smelting')

  event.blasting('minecraft:copper_nugget', remainingVanillaCopperGear)
    .xp(0.1)
    .cookingTime(100)
    .id('minecraft:copper_nugget_from_blasting')

  vanillaCopperGear.forEach(item => {
    const vanillaId = `minecraft:${item}`
    const overgearedId = `overgeared:${item}`

    event.remove({ output: vanillaId })
    event.replaceInput({}, vanillaId, overgearedId)
  })
})
