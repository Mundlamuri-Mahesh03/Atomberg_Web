import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Outlet, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'
import { layoutStyles } from '../styles/appLayout.styles'
export default function AppLayout() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        navigate('/')
    }

    return (
        <>
            <AppBar position="static" style={layoutStyles.appbar}>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }} style={layoutStyles.header}>
                        Atomberg Device Controller
                    </Typography>

                    <Button color="inherit" onClick={handleLogout} style={layoutStyles.logoutButton}>
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Box p={2}>
                <Outlet />
            </Box>
        </>
    )
}
