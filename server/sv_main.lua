lib.callback.register('rep_crafting:server:finishCrafting', function(source, data)
    local xPlayer = ESX.GetPlayerFromId(source)
    local itemData = Config.Crafting[data.craftingName].items[data.itemIndex + 1]
    if not itemData then
        return false
    end
    for _, material in ipairs(itemData.materials) do
        local count = exports.ox_inventory:GetPlayerItemCount(source, material.item, material.metadata)
        local required = material.required * data.quantity
        if count < required then
            Notify(source, string.format(Lang.notify.missing_materials, required, material.item), 'error', 5000)
            return false
        end
    end
    if itemData.cost and itemData.cost > 0 then
        if itemData.costType == 'black' then
            if not exports.ox_inventory:RemovePlayerItem(source, "black_money", itemData.cost) then
                Notify(source, Lang.notify.not_enough_money, 'error', 5000)
                return false
            end
        else
            if xPlayer.getMoney() < itemData.cost then
                Notify(source, Lang.notify.not_enough_money, 'error', 5000)
                return false
            else
                if not xPlayer.removeAccountMoney('money', itemData.cost) then
                    Notify(source, Lang.notify.not_enough_money, 'error', 5000)
                    return false
                end
            end
        end
    end
    local usedMaterials = {}
    for _, material in ipairs(itemData.materials) do
        local required = material.required * data.quantity
        if exports.ox_inventory:RemovePlayerItem(source, material.item, required, material.metadata) then
            table.insert(usedMaterials, {
                item = material.item,
                used = required,
                metadata = material.metadata
            })
        else
            for _, used in ipairs(usedMaterials) do
                exports.ox_inventory:AddItem(source, used.item, used.used, used.metadata)
            end
            return false
        end
    end
    local successRate = itemData.successRate
    local random = math.random(1, 100)
    if random > successRate then
        Notify(source, Lang.notify.craft_failed, 'error', 5000)
        return false
    end
    if exports.ox_inventory:CanCarryItem(source, itemData.item, itemData.rewards * data.quantity) then
        exports.ox_inventory:AddItem(source, itemData.item, itemData.rewards * data.quantity, itemData.metadata)
    else
        exports.rep_mailbox:AddItemToMailbox('mailbox_'..xPlayer.citizenid, itemData.item, itemData.rewards * data.quantity, itemData.metadata)
        Notify(source, Lang.notify.sent_to_mailbox, 'success', 5000)
    end
    lib.logger(source, 'CraftItem', ('"%s" crafted item x%s "%s"'):format(xPlayer.citizenid, data.quantity, itemData.item))
    return true
end)