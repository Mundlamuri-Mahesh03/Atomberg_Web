import { Card, CardContent, Button, Typography, Stack } from '@mui/material'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { useGetDevicesQuery, useSendCommandMutation } from '../../app/apiSlice'
import { deviceCardStyles } from '../../styles/deviceCard.styles'
import toast from 'react-hot-toast'


export default function FanControls() {
  const { deviceId } = useParams()
  const { apiKey, accessToken } = useSelector((s) => s.auth)
  const [sendCommand, { isLoading }] = useSendCommandMutation()

  const { data } = useGetDevicesQuery(
    { apiKey, accessToken },
    { skip: !accessToken }
  )

  const devices = data?.message?.devices_list || []
  const device = devices.find((d) => d.device_id === deviceId)

  if (!device) return <Typography>Loading device...</Typography>


  const send = async (command) => {
    try {
      await sendCommand({
        apiKey,
        accessToken,
        deviceId: device.device_id,
        command
      }).unwrap()

      toast.success('Command sent successfully')
    } catch (error) {
      toast.error(
        error?.data?.message || 'Failed to send command'
      )
    }
  }

  const currentSpeed = device.speed ?? 0
  const MAX_SPEED = 6
  const MIN_SPEED = 0

  return (
    <Card style={deviceCardStyles.cardContainer}>
      <Button onClick={() => window.history.back()} style={deviceCardStyles.flatBtn}>Back</Button>
      <CardContent>
        <Typography variant="h6" style={deviceCardStyles.deviceName}>{device.name}</Typography>

        <Typography variant="h6" style={deviceCardStyles.deviceName}>Power</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          <Button onClick={() => send({ power: true })} style={deviceCardStyles.flatBtn}>ON</Button>
          <Button onClick={() => send({ power: false })} style={deviceCardStyles.flatBtn}>OFF</Button>
        </Stack>

        <Typography variant="h6" style={deviceCardStyles.deviceName} mt={2}>Speed</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          {[1, 2, 3, 4, 5, 6].map((s) => (
            <Button key={s} onClick={() => send({ speed: s })} style={deviceCardStyles.roundBtn}>
              {s}
            </Button>
          ))}
        </Stack>
        <Typography variant="h6" style={deviceCardStyles.deviceName} mt={2}>Sleep</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          <Button
            disabled={isLoading}
            onClick={() => send({ sleep: true })}
            style={deviceCardStyles.flatBtn}
          >
            Sleep ON
          </Button>
          <Button
            disabled={isLoading}
            onClick={() => send({ sleep: false })}
            style={deviceCardStyles.flatBtn}
          >
            Sleep OFF
          </Button>
        </Stack>
        <Typography variant="h6" style={deviceCardStyles.deviceName} mt={2}>Lights</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          <Button
            disabled={isLoading}
            onClick={() => send({ led: true })}
            style={deviceCardStyles.flatBtn}
          >
            Light ON
          </Button>
          <Button
            disabled={isLoading}
            onClick={() => send({ led: false })}
            style={deviceCardStyles.flatBtn}
          >
            Light OFF
          </Button>
        </Stack>
        <Typography variant="h6" mt={2} style={deviceCardStyles.deviceName}>Speed Relative</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          {[1, 2, 3, 4, 5].map((v) => (
            <Button
              key={`inc-${v}`}
              disabled={currentSpeed + v > MAX_SPEED}
              onClick={() => send({ speedDelta: v })}
              style={deviceCardStyles.roundBtn}
            >
              +{v}
            </Button>
          ))}

          {[-1, -2, -3, -4, -5].map((v) => (
            <Button
              key={`dec-${v}`}
              disabled={currentSpeed + v < MIN_SPEED}
              onClick={() => send({ speedDelta: v })}
              style={deviceCardStyles.roundBtn}
            >
              {v}
            </Button>
          ))}
        </Stack>
        <Typography variant="h6" mt={2} style={deviceCardStyles.deviceName}>Light Brightness Settings</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          {[10, 30, 50, 70, 100].map((b) => (
            <Button
              key={b}
              disabled={isLoading}
              onClick={() => send({ brightness: b })}
              style={deviceCardStyles.roundBtn}
            >
              {b}%
            </Button>
          ))}
        </Stack>
        <Typography variant="h6" mt={2} style={deviceCardStyles.deviceName}>Adjust Brightness</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          {[10, 20, 30].map((v) => (
            <Button
              key={`inc-${v}`}
              disabled={isLoading}
              onClick={() => send({ brightnessDelta: v })}
              style={deviceCardStyles.roundBtn}
            >
              +{v}%
            </Button>
          ))}

          {[-10, -20, -30].map((v) => (
            <Button
              key={`dec-${v}`}
              disabled={isLoading}
              onClick={() => send({ brightnessDelta: v })}
              style={deviceCardStyles.roundBtn}
            >
              {v}%
            </Button>
          ))}
        </Stack>
        <Typography variant="h6" mt={2} style={deviceCardStyles.deviceName}>Light Mode Settings</Typography>
        <Stack direction="row" spacing={1} mt={2}>
          {["warm", "cool", "daylight"].map((mode) => (
            <Button
              key={mode}
              disabled={isLoading}
              onClick={() => send({ light_mode: mode })}
              style={deviceCardStyles.flatBtn}
            >
              {mode}
            </Button>
          ))}
        </Stack>

      </CardContent>
    </Card>
  )
}
