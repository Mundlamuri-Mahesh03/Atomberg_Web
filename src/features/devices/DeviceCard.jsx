import { Card, CardContent, Typography, Stack } from '@mui/material'
import { useSelector } from 'react-redux'
import { useGetDeviceStateQuery } from '../../app/apiSlice'
import { deviceCardStyles } from '../../styles/deviceCard.styles'


export default function FanControls({ device }) {
    const { apiKey, accessToken } = useSelector((s) => s.auth)

    const { data, isLoading, error } = useGetDeviceStateQuery(
        { apiKey, accessToken, deviceId: device.device_id },
        { skip: !accessToken }
    )

    const state = data?.message?.device_state?.[0] || {}

    if (isLoading) return <Typography>Loading status...</Typography>
    if (error) return <Typography color="error">Failed to load device state</Typography>

    return (
        <Card style={deviceCardStyles.cardContainer}>
            <CardContent>
                <Typography variant="h6" style={deviceCardStyles.deviceName}>{device.name}</Typography>
                <Typography variant="body2" style={deviceCardStyles.room}>{device.room}</Typography>

                <Stack spacing={1} mt={2}>
                    <Typography style={deviceCardStyles.status}>Power: {state.power === true ? 'ON' : 'OFF'}</Typography>
                    <Typography style={deviceCardStyles.status}>Speed: {state.last_recorded_speed ?? '-'}</Typography>
                    <Typography style={deviceCardStyles.status}>Sleep Mode: {state.sleep_mode === true ? 'ON' : 'OFF'}</Typography>
                    <Typography style={deviceCardStyles.status}>Status: {state.is_online === true ? 'Online' : 'Offline'}</Typography>
                </Stack>
            </CardContent>
        </Card>
    )
}
