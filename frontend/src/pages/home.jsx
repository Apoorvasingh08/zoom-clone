import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';
import { APP_NAME, APP_HOME_HEADING } from '../config/app';

const textFieldSx = {
    '& .MuiOutlinedInput-root': {
        color: 'white',
        '& fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
        '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.7)' },
        '&.Mui-focused fieldset': { borderColor: 'var(--accent-muted)' },
    },
    '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.7)' },
    '& .MuiInputLabel-root.Mui-focused': { color: 'var(--accent-muted)' },
};

function HomeComponent() {

    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory } = useContext(AuthContext);
    let handleJoinVideoCall = async () => {
        if (!meetingCode.trim()) return;
        await addToUserHistory(meetingCode)
        navigate(`/${meetingCode}`)
    }

    return (
        <div className="appPage">
            <div className="navBar">
                <div style={{ display: "flex", alignItems: "center" }}>
                    <h2>{APP_NAME}</h2>
                </div>

                <div className="navActions">
                    <IconButton
                        sx={{ color: 'white' }}
                        onClick={() => navigate("/history")}
                    >
                        <RestoreIcon />
                    </IconButton>
                    <p>History</p>

                    <Button
                        variant="outlined"
                        sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)', ml: 1 }}
                        onClick={() => {
                            localStorage.removeItem("token")
                            navigate("/auth")
                        }}
                    >
                        Logout
                    </Button>
                </div>
            </div>

            <div className="meetContainer">
                <div className="leftPanel">
                    <div>
                        <h2>{APP_HOME_HEADING}</h2>

                        <div className="meetForm">
                            <TextField
                                onChange={e => setMeetingCode(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleJoinVideoCall()}
                                label="Meeting Code"
                                variant="outlined"
                                sx={textFieldSx}
                            />
                            <Button onClick={handleJoinVideoCall} variant='contained' size="large">
                                Join
                            </Button>
                        </div>
                    </div>
                </div>
                <div className='rightPanel'>
                    <img src="/logo3.png" alt={`${APP_NAME} logo`} />
                </div>
            </div>
        </div>
    )
}

export default withAuth(HomeComponent)
