if not Framework.ESX() then return end

ESX = exports.es_extended:getSharedObject()

function Notify(text, type, duration)
    lib.notify({
        description = text or 'This notice is lacking in content.',
        type = type or 'success',
        duration = duration or 3000,
    })
end

ESX.SecureNetEvent('esx:updatePlayerData', function(key, val)
    Framework.PlayerData[key] = val
end)

RegisterNetEvent('esx:playerLoaded', function(xPlayer)
    Framework.PlayerData = xPlayer
end)

RegisterNetEvent('esx:setJob', function(job)
    Framework.PlayerData.job = job
end)