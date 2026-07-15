if not Framework.ESX() then return end

local ESX = exports.es_extended:getSharedObject()
Framework.PlayerLoaded = ESX.PlayerLoaded
RegisterNetEvent("esx:onPlayerSpawn", function(xPlayer, isNew)
    Wait(5000)
    ESX.PlayerData = ESX.GetPlayerData()
    ESX.PlayerLoaded = true
    Framework.PlayerLoaded = true
    Framework.PlayerData.money = {}
    for _, account in pairs(Framework.PlayerData.accounts) do
        if account.name == "bank" then
            Framework.PlayerData.money.bank = account.money
        elseif account.name == "money" then
            Framework.PlayerData.money.cash = account.money
        elseif account.name == "ccoin" then
            Framework.PlayerData.money.coin = account.money
        end
    end
end)

RegisterNetEvent("esx:setAccountMoney", function(account)
    if Framework.PlayerData == nil then
        Framework.PlayerData = ESX.GetPlayerData()
    end
    if Framework.PlayerData.money == nil then
        Framework.PlayerData.money = {}
    end
    if account.name == "ccoin" then
        Framework.PlayerData.money.coin = account.money
    elseif account.name == "bank" then
        Framework.PlayerData.money.bank = account.money
    elseif account.name == "money" then
        Framework.PlayerData.money.cash = account.money
    end
end)

CreateThread(function()
    while not Framework.PlayerLoaded do Wait(1000) end
    Framework.PlayerData = ESX.GetPlayerData()
    Framework.PlayerData.money = {}
    for _, account in pairs(Framework.PlayerData.accounts) do
        if account.name == "bank" then
            Framework.PlayerData.money.bank = account.money
        elseif account.name == "money" then
            Framework.PlayerData.money.cash = account.money
        elseif account.name == "ccoin" then
            Framework.PlayerData.money.coin = account.money
        end
    end
end)