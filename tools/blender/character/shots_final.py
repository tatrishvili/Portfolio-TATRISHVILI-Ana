SAMPLES = 64
SHOTS = [("hero", "render_main_camera", (1080, 1350), ("Wave", 15), {"Smile": 0.8}),
         ("herofront", "render_apose_front", (1080, 1350), None),
         ("facefront", "x_neutral", (540, 540), None),
         ("facefront", "x_blink", (540, 540), None, {"Blink": 1.0}),
         ("facefront", "x_smile", (540, 540), None, {"Smile": 1.0}),
         ("facefront", "x_open", (540, 540), None, {"MouthOpen": 1.0}),
         ("facefront", "x_surprised", (540, 540), None, {"Surprised": 1.0}),
         ("hero", "y_idle", (360, 450), ("Idle", 30)), ("hero", "y_wave", (360, 450), ("Wave", 15), {"Smile": 0.8}),
         ("side", "y_walk", (360, 450), ("Walk", 8)), ("hero", "y_sit", (360, 450), ("Sit", 40)),
         ("hero", "y_celebrate", (360, 450), ("Jump", 15), {"Smile": 1.0}), ("hero", "y_look", (360, 450), ("LookAround", 30))]
