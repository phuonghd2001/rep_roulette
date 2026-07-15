Config = {}

Config.Lang = {
    en = {
        blip = {
            crafting = "Crafting"
        },
        interact = {
            crafting = "Crafting"
        },
        notify = {
            missing_materials = "You are missing x%d %s",
            craft_failed = "Crafting failed",
            sent_to_mailbox = "Items have been sent to your mailbox",
            not_enough_money = "You do not have enough money",
        },
        web = {
            all_items = 'Tất cả vật phẩm',
            upgrade = 'Nâng cấp',
            upgrade_cost = 'Chi phí nâng cấp',
            upgrade_rate = 'Tỉ lệ nâng cấp',
            quantity = 'Số lượng',
            materials_need = 'Nguyên liệu cần có',
            check = 'Kiểm tra',
            success = 'Chế tạo thành công',
            failed = 'Chế tạo thất bại',
            status = 'Trạng thái',
            time = 'Thời gian',
            progress = 'Tiến độ',
            remaining_time = 'Thời gian còn lại',
            select_item = 'Chọn vật phẩm',
            crafting = 'Đang chế tạo',
            crafted = 'Đã chế tạo',
        }
    },
    vi = {
        blip = {
            crafting = "Chế Tạo"
        },
        interact = {
            crafting = "Chế Tạo"
        },
        notify = {
            missing_materials = "Bạn thiếu x%d %s",
            craft_failed = "Chế tạo thất bại",
            sent_to_mailbox = "Vật phẩm đã được gửi đến bưu điện của bạn",
            not_enough_money = "Bạn không đủ tiền",
        },
        web = {
            title = "CHẾ TẠO",
            search = "Tìm kiếm",
            manufacturing = "Đang chế tạo",
            process = "Tiến trình",
            amount = "Số lượng",
            time = "Thời gian",
            second = "giây",
            check = "KIỂM TRA",
            rate = "TỶ LỆ",
            price = "GIÁ",
            crafting = "CHẾ TẠO",
            rewards = "THƯỞNG",
        }
    },
    kh = {
        blip = {
            crafting = "ការផលិត"
        },
        interact = {
            crafting = "ការផលិត"
        },
        notify = {
            missing_materials = "អ្នកខ្វះ x%d %s",
            craft_failed = "ការផលិតបានបរាជ័យ",
            sent_to_mailbox = "វត្ថុត្រូវបានផ្ញើទៅប្រអប់សំបុត្ររបស់អ្នក",
            not_enough_money = "អ្នកមិនមានប្រាក់គ្រប់គ្រាន់",
        },
        web = {
            title = "ការផលិត",
            search = "ស្វែងរក",
            manufacturing = "ការផលិត",
            process = "ស្ថិតិ",
            amount = "ចំនួន",
            time = "ពេលពេល",
            second = "វិនាទី",
            check = "ពិន្ទុ",
            rate = "ស្តង់ដារ",
            price = "តម្លៃ",
            crafting = "ការផលិត",
            rewards = "ជំនូរ",
        }
    },
}

local _lang = GetConvar('repscripts:locale', 'en')
Lang = Config.Lang[_lang]

Config.Crafting = {
    Clothing = {
        props = 'prop_tool_bench02',
        coords = vector4(-1555.71, -965.99, 12.02, 320.0),
        blips = {
            enable = false,
            sprite = 544,
            color = 2,
            scale = 0.8,
            label = "Crafting",
        },
        items = {
            [1] = {
                item = "cloth_tier_2",
                rewards = 1,
                materials = {
                    {
                        item = "cloth_tier_1",
                        required = 5
                    },
                },
                craftTime = 5,
                successRate = 80,
                cost = 1000,
                status = false
            },
            [2] = {
                item = "cloth_tier_3",
                rewards = 1,
                materials = {
                    {
                        item = "cloth_tier_2",
                        required = 5
                    },
                },
                craftTime = 5,
                successRate = 80,
                cost = 1000,
                status = false
            },
            [3] = {
                item = "cloth_tier_4",
                rewards = 1,
                materials = {
                    {
                        item = "cloth_tier_3",
                        required = 5
                    },
                },
                craftTime = 5,
                successRate = 80,
                cost = 1000,
                status = false
            },
            [4] = {
                item = "cloth_tier_5",
                rewards = 1,
                materials = {
                    {
                        item = "cloth_tier_4",
                        required = 5
                    },
                },
                craftTime = 5,
                successRate = 80,
                cost = 1000,
                status = false
            },
        },
    },
    Prospecting = {
        props = 'gr_prop_gr_bench_04a',
        coords = vector4(-569.6574, -1780.3199, 21.3904, 325.0),
        blips = {
            enable = true,
            sprite = 779,
            color = 51,
            scale = 0.8,
            label = "Crafting",
        },
        items = {
            [1] = {
                item = "detector",
                rewards = 1,
                materials = {
                    {
                        item = "box_screws",
                        required = 1
                    },
                    {
                        item = "box_ore_silicon",
                        required = 1
                    },
                    {
                        item = "ore_gold",
                        required = 2
                    },
                    {
                        item = "box_ore_tin",
                        required = 3
                    },
                },
                craftTime = 60,
                successRate = 100,
                cost = 1000,
                status = false
            },
            [2] = {
                item = "lockpick",
                rewards = 1,
                materials = {
                    {
                        item = "box_ore_mangan",
                        required = 1
                    },
                    {
                        item = "box_ore_copper",
                        required = 2
                    },
                    {
                        item = "box_ore_iron",
                        required = 1
                    },
                },
                craftTime = 60,
                successRate = 100,
                cost = 2500,
                status = false
            },
            [3] = {
                item = "boltcutters",
                rewards = 1,
                materials = {
                    {
                        item = "box_ore_silicon",
                        required = 1
                    },
                    {
                        item = "ore_iron",
                        required = 3
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 1000,
                status = false
            },
        }
    },
    Weapons = {
        props = 'gr_prop_gr_bench_01b',
        coords = vector4(120.2297, -3182.8364, 4.9958, 90.0),
        blips = {
            enable = true,
            sprite = 544,
            color = 1,
            scale = 1.0,
            label = "Crafting Weapons",
        },
        items = {
            [1] = {
                item = "WEAPON_MACHETE",
                rewards = 1,
                materials = {
                    {
                        item = "scrap_metal_2",
                        required = 15
                    },
                    {
                        item = "box_ore_mangan",
                        required = 1
                    }
                },
                craftTime = 120,
                successRate = 100,
                cost = 10000,
                costType = 'black',
                status = false
            },
            [2] = {
                item = "WEAPON_POOLCUE",
                rewards = 1,
                materials = {
                    {
                        item = "scrap_metal_2",
                        required = 18
                    },
                    {
                        item = "box_ore_tin",
                        required = 1
                    }
                },
                craftTime = 120,
                successRate = 100,
                cost = 15000,
                costType = 'black',
                status = false
            },
            [3] = {
                item = "ticket",
                rewards = 1,
                metadata = {
                    label = "Skin Ticket - Amenoma Kageuchi",
                    image = "ticket_WEAPON_AMENOMA_KAGEUCHI",
                    weaponName = "WEAPON_MACHETE",
                    skinName = "w_me_amenoma_kageuchi",
                },
                materials = {
                    {
                        item = "manhve",
                        required = 10,
                        metadata = {
                            label = "Skin Fragment - Amenoma Kageuchi",
                            image = "manhve_WEAPON_AMENOMA_KAGEUCHI",
                            weaponName = "WEAPON_MACHETE",
                            skinName = "w_me_amenoma_kageuchi",
                        },
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 5000,
                status = false
            },
            [4] = {
                item = "ticket",
                rewards = 1,
                metadata = {
                    label = "Skin Ticket - Freedom Sworn",
                    image = "ticket_WEAPON_FREEDOM_SWORN",
                    weaponName = "WEAPON_MACHETE",
                    skinName = "w_me_freedom_sworn",
                },
                materials = {
                    {
                        item = "manhve",
                        required = 10,
                        metadata = {
                            label = "Skin Fragment - Freedom Sworn",
                            image = "manhve_WEAPON_FREEDOM_SWORN",
                            weaponName = "WEAPON_MACHETE",
                            skinName = "w_me_freedom_sworn",
                        },
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 5000,
                status = false
            },
            [5] = {
                item = "ticket",
                rewards = 1,
                metadata = {
                    label = "Skin Ticket - Mistsplitter Reforged",
                    image = "ticket_WEAPON_MISTSPLITTER_REFORGED",
                    weaponName = "WEAPON_MACHETE",
                    skinName = "w_me_mistsplitter_reforged",
                },
                materials = {
                    {
                        item = "manhve",
                        required = 10,
                        metadata = {
                            label = "Skin Fragment - Mistsplitter Reforged",
                            image = "manhve_WEAPON_MISTSPLITTER_REFORGED",
                            weaponName = "WEAPON_MACHETE",
                            skinName = "w_me_mistsplitter_reforged",
                        },
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 5000,
                status = false
            },
            [6] = {
                item = "ticket",
                rewards = 1,
                metadata = {
                    label = "Skin Ticket - Musou Isshin",
                    image = "ticket_WEAPON_MUSOU_ISSHIN",
                    weaponName = "WEAPON_MACHETE",
                    skinName = "w_me_musou_isshin",
                },
                materials = {
                    {
                        item = "manhve",
                        required = 10,
                        metadata = {
                            label = "Skin Fragment - Musou Isshin",
                            image = "manhve_WEAPON_MUSOU_ISSHIN",
                            weaponName = "WEAPON_MACHETE",
                            skinName = "w_me_musou_isshin",
                        },
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 5000,
                status = false
            },
            [7] = {
                item = "ticket",
                rewards = 1,
                metadata = {
                    label = "Skin Ticket - Sabre Sword",
                    image = "ticket_WEAPON_SABRE_SWORD",
                    weaponName = "WEAPON_MACHETE",
                    skinName = "w_me_sabre_sword",
                },
                materials = {
                    {
                        item = "manhve",
                        required = 10,
                        metadata = {
                            label = "Skin Fragment - Sabre Sword",
                            image = "manhve_WEAPON_SABRE_SWORD",
                            weaponName = "WEAPON_MACHETE",
                            skinName = "w_me_sabre_sword",
                        },
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 5000,
                status = false
            },
            [8] = {
                item = "ticket",
                rewards = 1,
                metadata = {
                    label = "Skin Ticket - Wolf Fang",
                    image = "ticket_WEAPON_WOLF_FANG",
                    weaponName = "WEAPON_MACHETE",
                    skinName = "w_me_wolf_fang",
                },
                materials = {
                    {
                        item = "manhve",
                        required = 10,
                        metadata = {
                            label = "Skin Fragment - Wolf Fang",
                            image = "manhve_WEAPON_WOLF_FANG",
                            weaponName = "WEAPON_MACHETE",
                            skinName = "w_me_wolf_fang",
                        },
                    }
                },
                craftTime = 60,
                successRate = 100,
                cost = 5000,
                status = false
            },
        }
    },
    Box = {
        props = 'gr_prop_gr_lathe_01c',
        coords = vector4(160.4814, -2895.8728, 5.0000, 90.0),
        blips = {
            enable = true,
            sprite = 478,
            color = 31,
            scale = 0.8,
            label = "Crafting Box",
        },
        items = {
            [1] = {
                item = "box_ore_niken",
                rewards = 1,
                materials = {
                    {
                        item = "ore_niken",
                        required = 5
                    },
                    {
                        item = "log_maple",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [2] = {
                item = "box_ore_crom",
                rewards = 1,
                materials = {
                    {
                        item = "ore_crom",
                        required = 5
                    },
                    {
                        item = "log_oak",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [3] = {
                item = "box_ore_silicon",
                rewards = 1,
                materials = {
                    {
                        item = "ore_silicon",
                        required = 5
                    },
                    {
                        item = "log_pine",
                        required = 5
                    },
                    {
                        item = "ore_mangan",
                        required = 5
                    },
                    {
                        item = "log_birch",
                        required = 5
                    },
                    {
                        item = "ore_gold",
                        required = 5
                    },
                    {
                        item = "log_oak",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [4] = {
                item = "box_ore_mangan",
                rewards = 1,
                materials = {
                    {
                        item = "ore_mangan",
                        required = 5
                    },
                    {
                        item = "log_birch",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [5] = {
                item = "box_ore_gold",
                rewards = 1,
                materials = {
                    {
                        item = "ore_gold",
                        required = 5
                    },
                    {
                        item = "log_oak",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [6] = {
                item = "box_ore_tin",
                rewards = 1,
                materials = {
                    {
                        item = "ore_tin",
                        required = 5
                    },
                    {
                        item = "log_pine",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [7] = {
                item = "box_ore_copper",
                rewards = 1,
                materials = {
                    {
                        item = "ore_copper",
                        required = 5
                    },
                    {
                        item = "log_birch",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [8] = {
                item = "box_ore_silver",
                rewards = 1,
                materials = {
                    {
                        item = "ore_silver",
                        required = 5
                    },
                    {
                        item = "log_oak",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [9] = {
                item = "box_ore_iron",
                rewards = 1,
                materials = {
                    {
                        item = "ore_iron",
                        required = 5
                    },
                    {
                        item = "log_birch",
                        required = 5
                    },
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
            [10] = {
                item = "log_oak",
                rewards = 5,
                materials = {
                    {
                        item = "box_log_oak",
                        required = 1
                    }
                },
                craftTime = 180,
                successRate = 100,
                cost = 0,
                status = false
            },
            [11] = {
                item = "log_birch",
                rewards = 5,
                materials = {
                    {
                        item = "box_log_birch",
                        required = 1
                    }
                },
                craftTime = 180,
                successRate = 100,
                cost = 0,
                status = false
            },
            [12] = {
                item = "log_pine",
                rewards = 5,
                materials = {
                    {
                        item = "box_log_pine",
                        required = 1
                    }
                },
                craftTime = 180,
                successRate = 100,
                cost = 0,
                status = false
            },
            [13] = {
                item = "box_screws",
                rewards = 1,
                materials = {
                    {
                        item = "screw",
                        required = 25
                    }
                },
                craftTime = 180,
                successRate = 100,
                cost = 250,
                status = false
            },
        }
    },
    ReturnBox = {
        props = 'prop_planer_01',
        coords = vector4(160.7203, -2891.8279, 5.0000, 90.0),
        blips = {
            enable = false,
            sprite = 779,
            color = 51,
            scale = 0.8,
            label = "Recycle Machine",
        },
        items = {
            [1] = {
                item = "scrap_metal_1",
                rewards = 1,
                materials = {
                    {
                        item = "lite_beer",
                        required = 1
                    }
                },
                craftTime = 15,
                successRate = 100,
                cost = 0,
                status = false
            },
            [2] = {
                item = "scrap_metal_1",
                rewards = 1,
                materials = {
                    {
                        item = "old_cola",
                        required = 1
                    }
                },
                craftTime = 15,
                successRate = 100,
                cost = 0,
                status = false
            },
            [3] = {
                item = "scrap_metal_1",
                rewards = 2,
                materials = {
                    {
                        item = "grand_club_lighter",
                        required = 1
                    }
                },
                craftTime = 25,
                successRate = 100,
                cost = 0,
                status = false
            },
            [4] = {
                item = "scrap_metal_1",
                rewards = 2,
                materials = {
                    {
                        item = "lunch_box",
                        required = 1
                    }
                },
                craftTime = 25,
                successRate = 100,
                cost = 0,
                status = false
            },
            [5] = {
                item = "scrap_metal_1",
                rewards = 4,
                materials = {
                    {
                        item = "first_aid_kit",
                        required = 1
                    }
                },
                craftTime = 50,
                successRate = 100,
                cost = 0,
                status = false
            },
            [6] = {
                item = "scrap_metal_1",
                rewards = 4,
                materials = {
                    {
                        item = "vintage_binoculars",
                        required = 1
                    }
                },
                craftTime = 50,
                successRate = 100,
                cost = 0,
                status = false
            },
            [7] = {
                item = "scrap_metal_3",
                rewards = 1,
                materials = {
                    {
                        item = "scrap_metal_2",
                        required = 10
                    }
                },
                craftTime = 180,
                successRate = 100,
                cost = 50,
                status = false
            },
            [8] = {
                item = "scrap_metal_2",
                rewards = 1,
                materials = {
                    {
                        item = "scrap_metal_1",
                        required = 10
                    }
                },
                craftTime = 180,
                successRate = 100,
                cost = 50,
                status = false
            },
        }
    },
    Weed = {
        props = nil,
        coords = vector4(1389.11, 3605.60, 38.94, 288.83),
        blips = {
            enable = true,
            sprite = 153,
            color = 1,
            scale = 0.8,
            label = "Crafting MED",
        },
        items = {
            [1] = {
                item = "firstaid_2",
                rewards = 1,
                materials = {
                    {
                        item = "cannabis_extract",
                        required = 1
                    },
                    {
                        item = "first_aid_kit",
                        required = 1
                    },
                },
                craftTime = 120,
                successRate = 100,
                cost = 2500,
                costType = 'black',
                status = false
            },
            [2] = {
                item = "bandage",
                rewards = 5,
                materials = {
                    {
                        item = "cannabis_extract",
                        required = 1
                    },
                    {
                        item = "first_aid_kit",
                        required = 1
                    },
                },
                craftTime = 120,
                successRate = 100,
                cost = 500,
                status = false
            },
        },
    },
    -- Warzone_Craft_1 = {
    --     props = nil,
    --     coords = vector4(2748.9065, 1526.3163, 24.5007, 166.2347),
    --     blips = {
    --         enable = true,
    --         sprite = 84,
    --         color = 1,
    --         scale = 0.8,
    --         label = "Warzone Craft",
    --     },
    --     items = {
    --         [1] = {
    --             item = "firstaid_2",
    --             rewards = 1,
    --             materials = {
    --                 {
    --                     item = "cannabis_extract",
    --                     required = 1
    --                 },
    --                 {
    --                     item = "first_aid_kit",
    --                     required = 1
    --                 },
    --             },
    --             craftTime = 120,
    --             successRate = 100,
    --             cost = 2500,
    --             costType = 'black',
    --             status = false
    --         },
    --         [2] = {
    --             item = "bandage",
    --             rewards = 5,
    --             materials = {
    --                 {
    --                     item = "cannabis_extract",
    --                     required = 1
    --                 },
    --                 {
    --                     item = "first_aid_kit",
    --                     required = 1
    --                 },
    --             },
    --             craftTime = 120,
    --             successRate = 100,
    --             cost = 500,
    --             status = false
    --         },
    --     },
    -- },
    -- Warzone_Craft_2 = {
    --     props = nil,
    --     coords = vector4(2393.3486, 3077.4553, 48.1733, 91.3358),
    --     blips = {
    --         enable = true,
    --         sprite = 84,
    --         color = 1,
    --         scale = 0.8,
    --         label = "Warzone Craft",
    --     },
    --     items = {
    --         [1] = {
    --             item = "firstaid_2",
    --             rewards = 1,
    --             materials = {
    --                 {
    --                     item = "cannabis_extract",
    --                     required = 1
    --                 },
    --                 {
    --                     item = "first_aid_kit",
    --                     required = 1
    --                 },
    --             },
    --             craftTime = 120,
    --             successRate = 100,
    --             cost = 2500,
    --             costType = 'black',
    --             status = false
    --         },
    --         [2] = {
    --             item = "bandage",
    --             rewards = 5,
    --             materials = {
    --                 {
    --                     item = "cannabis_extract",
    --                     required = 1
    --                 },
    --                 {
    --                     item = "first_aid_kit",
    --                     required = 1
    --                 },
    --             },
    --             craftTime = 120,
    --             successRate = 100,
    --             cost = 500,
    --             status = false
    --         },
    --     },
    -- },
    -- Warzone_Craft_3 = {
    --     props = nil,
    --     coords = vector4(55.8168, 3714.0322, 39.7549, 88.1095),
    --     blips = {
    --         enable = true,
    --         sprite = 84,
    --         color = 1,
    --         scale = 0.8,
    --         label = "Warzone Craft",
    --     },
    --     items = {
    --         [1] = {
    --             item = "firstaid_2",
    --             rewards = 1,
    --             materials = {
    --                 {
    --                     item = "cannabis_extract",
    --                     required = 1
    --                 },
    --                 {
    --                     item = "first_aid_kit",
    --                     required = 1
    --                 },
    --             },
    --             craftTime = 120,
    --             successRate = 100,
    --             cost = 2500,
    --             costType = 'black',
    --             status = false
    --         },
    --         [2] = {
    --             item = "bandage",
    --             rewards = 5,
    --             materials = {
    --                 {
    --                     item = "cannabis_extract",
    --                     required = 1
    --                 },
    --                 {
    --                     item = "first_aid_kit",
    --                     required = 1
    --                 },
    --             },
    --             craftTime = 120,
    --             successRate = 100,
    --             cost = 500,
    --             status = false
    --         },
    --     },
    -- },
}

Framework = {}

function Framework.ESX()
    return GetResourceState("es_extended") ~= "missing"
end

function Framework.QBCore()
    return GetResourceState("qb-core") ~= "missing"
end

function Framework.QBox()
    return GetResourceState("qbx_core") ~= "missing"
end
