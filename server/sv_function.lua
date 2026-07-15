function Notify(src, description, typeNotify, duration)
    lib.notify(src, {
        description = description or '',
        type = typeNotify or 'info',
        position = 'bottom',
        duration = duration or 5000
    })
end