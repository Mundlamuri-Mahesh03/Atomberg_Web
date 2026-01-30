
import { useSelector } from 'react-redux'
import { useGetDevicesQuery } from '../../app/apiSlice'
import { Button, Grid, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import DeviceCard from './DeviceCard'
import { deviceCardStyles } from '../../styles/deviceCard.styles'

export default function DevicesPage() {
  const { apiKey, accessToken } = useSelector((s) => s.auth)
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetDevicesQuery(
    { apiKey, accessToken },
    { skip: !accessToken }
  )

  if (isLoading) return <Typography>Loading devices...</Typography>
  if (error) return <Typography color="error">Failed to load devices</Typography>

  const devices = data?.message?.devices_list || []

  if (devices.length === 0)
    return <Typography>No devices found</Typography>

  return (
    <Grid container spacing={2} >
      {devices.map((device) => (
        <Grid item xs={12} md={6} key={device.device_id} style={deviceCardStyles.gridContainer}>
          <DeviceCard device={device} />
          <Button color='primary' onClick={() => navigate(`/devices/${device.device_id}`)} style={deviceCardStyles.controlBtn}>Control {device.name}</Button>
        </Grid>
      ))}
    </Grid>
  )
}
