local inCrafting = false
local props = {}
local items = {}
local cacheCrafting = {}
local uiReady = false

local function SetLang()
    SendNUIMessage({
        action = 'setLang',
        data = Lang.web
    })
end

RegisterNuiCallback('uiReady', function(_, cb)
    uiReady = true
    SetLang()
    cb('ok')
end)

function InitCrafting()
    for item, data in pairs(exports.ox_inventory:Items()) do
        items[data.name] = {
            name = data.name,
            label = data.label,
            image = "https://api.repscripts.com/uploads/items/"..data.name..".png",
            description = data.description,
            weight = data.weight
        }
    end
    for k, v in pairs(Config.Crafting) do
        if v.blips.enable then
            local blip = AddBlipForCoord(v.coords.x, v.coords.y, v.coords.z)
            SetBlipSprite(blip, v.blips.sprite)
            SetBlipDisplay(blip, 4)
            SetBlipScale(blip, v.blips.scale)
            SetBlipColour(blip, v.blips.color)
            SetBlipAsShortRange(blip, true)
            BeginTextCommandSetBlipName("STRING")
            AddTextComponentString(v.blips.label)
            EndTextCommandSetBlipName(blip)
        end
        if v.props then
            lib.requestModel(v.props)
            local prop = CreateObject(v.props, v.coords.x, v.coords.y, v.coords.z, false, false, false)
            SetEntityHeading(prop, v.coords.w)
            PlaceObjectOnGroundProperly(prop)
            FreezeEntityPosition(prop, true)
            SetEntityInvincible(prop, true)
            SetModelAsNoLongerNeeded(v.props)
            props[k] = prop
        end
        exports.rep_interact:addCoords(vec3(v.coords.x, v.coords.y, v.coords.z), {
            label = Lang.interact.crafting,
            icon = "hand",
            distance = 2.0,
            onSelect = function(data) OpenCrafting(k) end,
            canInteract = function(entity, distance, coords, name)
                return distance < 2.0
            end
        })
    end
end

CreateThread(function()
    while not Framework.PlayerLoaded do Wait(1000) end
    InitCrafting()
end)

function OpenCrafting(name)
    if not uiReady then return end
    local money = Framework.PlayerData.money.cash
    local isVip = lib.callback.await('rep_mainmenu:server:checkVip', false)
    local userData = {
        coins = Framework.PlayerData.money.ccoin,
        money = Framework.PlayerData.money.cash,
        bank = Framework.PlayerData.money.bank,
        vip = isVip,
    }
    local craftItems = {
        craftingName = name,
        listItems = {},
        itemCrafting = cacheCrafting[name] or {},
    }
    local userItems = {}
    -- local checkInteract = exports.rep_warzone:CheckTopGangInZone(name)
    -- if not checkInteract then Notify('You do not have permission to perform this action.') return end
    for k, v in pairs(Config.Crafting[name].items) do
        local materials = {}
        for k2, v2 in pairs(v.materials) do
            table.insert(materials, {
                id = v2.item,
                label = (v2.metadata and v2.metadata.label) and v2.metadata.label or items[v2.item].label,
                item = v2.item,
                image = (v2.metadata and v2.metadata.image) and "https://api.repscripts.com/uploads/items/"..v2.metadata.image..".png" or items[v2.item].image,
                required = v2.required,
            })
        end
        table.insert(craftItems.listItems, {
            id = k,
            metadata = {
                label = (v.metadata and v.metadata.label) and v.metadata.label or items[v.item].label,
                image = (v.metadata and v.metadata.image) and "https://api.repscripts.com/uploads/items/"..v.metadata.image..".png" or items[v.item].image,
                level = (v.metadata and v.metadata.level) and v.metadata.level or 1,
            },
            description = (v.metadata and v.metadata.description) and v.metadata.description or items[v.item].description,
            materials = materials,
            craftTime = v.craftTime,
            successRate = v.successRate,
            cost = v.cost,
            maxQuantity = v.maxQuantity or 1,
        })
    end
    for item, data in pairs(exports.ox_inventory:Items()) do
        table.insert(userItems, {
            id = data.name,
            item = data.name,
            count = data.count,
        })
    end
    SetNuiFocus(true, true)
    SendNUIMessage({
        action = 'showCrafting',
        data = {
            show = true,
            userData = userData,
            userItems = userItems,
            craftItems = craftItems,
        }
    })
end

RegisterNuiCallback('closeCrafting', function(data)
    SetNuiFocus(false, false)
end)

RegisterNuiCallback('startCraft', function(data, cb)
    data.item.quantity = data.quantity
    data.item.timestamp = data.timestamp
    if not cacheCrafting[data.craftingName] then
        cacheCrafting[data.craftingName] = {}
    end
    print(data.item)
    table.insert(cacheCrafting[data.craftingName], data.item)
end)

RegisterNuiCallback('finishCrafting', function(data, cb)
    local success, usedMaterials = lib.callback.await('rep_crafting:server:finishCrafting', false, data)
    for k, v in pairs(Config.Crafting[data.craftingName].items) do
        for k2, v2 in pairs(v.materials) do
            v2.available = lib.callback.await('ox_inventory:searchPlayer', false, 'count', v2.item, v2.metadata) or 0
        end
    end
    SendNUIMessage({
        action = 'showCrafting',
        data = {
            show = true,
            craftingData = Config.Crafting[data.craftingName].items,
            updateMaterialsOnly = true
        }
    })
    cb({ success = success })
end)

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    for k, v in pairs(props) do
        if DoesEntityExist(v) then
            DeleteEntity(v)
        end
    end
end)