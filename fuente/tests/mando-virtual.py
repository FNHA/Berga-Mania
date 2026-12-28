"""Mando de PS4 virtual conectado al sistema operativo (ViGEmBus en Windows, uinput en Linux).
Obedece por la entrada estándar: «b <botón> <0..1>» con la numeración estándar de los navegadores y «x <-1..1>» para la palanca izquierda."""
import sys
import vgamepad as vg

B, D = vg.DS4_BUTTONS, vg.DS4_DPAD_DIRECTIONS
BOT = {0: B.DS4_BUTTON_CROSS, 1: B.DS4_BUTTON_CIRCLE, 2: B.DS4_BUTTON_SQUARE, 3: B.DS4_BUTTON_TRIANGLE, 4: B.DS4_BUTTON_SHOULDER_LEFT, 5: B.DS4_BUTTON_SHOULDER_RIGHT, 8: B.DS4_BUTTON_SHARE, 9: B.DS4_BUTTON_OPTIONS}
CRUZ = {(0, 0): D.DS4_BUTTON_DPAD_NONE, (0, -1): D.DS4_BUTTON_DPAD_NORTH, (0, 1): D.DS4_BUTTON_DPAD_SOUTH, (-1, 0): D.DS4_BUTTON_DPAD_WEST, (1, 0): D.DS4_BUTTON_DPAD_EAST}
g = vg.VDS4Gamepad()
cruz = {12: 0, 13: 0, 14: 0, 15: 0}
golpes = [0]


def vibra(client, target, large_motor, small_motor, led_number, user_data):
    if large_motor or small_motor:
        golpes[0] += 1
        if golpes[0] < 4:
            print('vibración recibida:', large_motor, small_motor, flush=True)


try:
    g.register_notification(callback_function=vibra)
except Exception as e:  # en Linux puede no estar
    print('sin aviso de vibración:', e, flush=True)
g.update()
print('mando listo: vendedor %04x producto %04x' % (g.get_vid(), g.get_pid()), flush=True)
for linea in sys.stdin:
    p = linea.split()
    if not p:
        continue
    if p[0] == 'x':
        g.left_joystick_float(x_value_float=float(p[1]), y_value_float=0.0)
    elif p[0] == 'b':
        i, v = int(p[1]), float(p[2])
        if i in (6, 7):  # como el de verdad: el gatillo manda su recorrido y además su botón
            (g.left_trigger_float if i == 6 else g.right_trigger_float)(value_float=v)
            t = B.DS4_BUTTON_TRIGGER_LEFT if i == 6 else B.DS4_BUTTON_TRIGGER_RIGHT
            (g.press_button if v > .05 else g.release_button)(button=t)
        elif i in cruz:
            cruz[i] = 1 if v > .5 else 0
            g.directional_pad(direction=CRUZ[(cruz[15] - cruz[14], cruz[13] - cruz[12])])
        else:
            (g.press_button if v > .5 else g.release_button)(button=BOT[i])
    g.update()
