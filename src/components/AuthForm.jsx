import { useState, useEffect } from 'react'
import { Button, TextField, Box, Typography } from '@mui/material'
import { useGetAccessTokenMutation } from '../app/apiSlice'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../features/auth/authSlice'
import { authStyle } from '../styles/authForm.style'
import toast from 'react-hot-toast'

export default function AuthForm() {
    const [apiKey, setApiKey] = useState('')
    const [refreshToken, setRefreshToken] = useState('')
    const [getAccessToken, { isLoading, isError }] = useGetAccessTokenMutation()
    const dispatch = useDispatch()
    const [errors, setErrors] = useState({
        apiKey: false,
        refreshToken: false
    })


    const handleSubmit = async () => {
        const newErrors = {
            apiKey: !apiKey.trim(),
            refreshToken: !refreshToken.trim()
        }

        setErrors(newErrors)
        if (newErrors.apiKey || newErrors.refreshToken) {
            return
        }

        const res = await getAccessToken({ apiKey, refreshToken }).unwrap()
        dispatch(
            setCredentials({
                apiKey,
                accessToken: res.message.access_token
            })
        )
    }

    useEffect(() => {
        if (isError) {
            toast.error('Authentication failed. Please check credentials.')
            setApiKey('')
            setRefreshToken('')
        }
    }, [isError])


    return (
        <Box maxWidth={400} mx="auto" mt={8} style={authStyle.formContainer}>
            <Typography variant="h5" gutterBottom style={authStyle.textStyle}>
                Atomberg Login
            </Typography>

            <TextField
                fullWidth
                label="API Key"
                margin="normal"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                error={errors.apiKey}
                helperText={errors.apiKey ? 'API Key is required' : ''}
            />


            <TextField
                fullWidth
                label="Refresh Token"
                margin="normal"
                multiline
                value={refreshToken}
                onChange={(e) => setRefreshToken(e.target.value)}
                error={errors.refreshToken}
                helperText={errors.refreshToken ? 'Refresh Token is required' : ''}
            />


            <Button
                fullWidth
                variant="contained"
                sx={{ mt: 2 }}
                onClick={handleSubmit}
                disabled={isLoading}
                style={authStyle.accessToken}
            >
                Get Access Token
            </Button>
        </Box>
    )
}
