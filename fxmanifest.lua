fx_version 'cerulean'
game 'gta5'
version '1.0.0'
description 'Rep Scripts'
author "Rep Scripts"

ox_lib 'locale'

shared_scripts {
    '@ox_lib/init.lua',
    'config.lua',
}
-- shared_script "@rep_clientloader/resources.lua"
-- shared_script "@rep_clientloader/shared/clientloader.lua"

client_scripts {
    'client/**/*',
}
server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/**/*',
}

ui_page 'web/dist/index.html'
-- ui_page 'http://localhost:5173/'

files {
    'web/dist/index.html',
    'web/dist/**/*',
    'locales/*.json',
}

lua54 'yes'
use_experimental_fxv2_oal 'yes'