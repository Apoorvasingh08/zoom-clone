import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';
import { IconButton, Button } from '@mui/material';
import '../App.css';
import { APP_NAME } from '../config/app';
import withAuth from '../utils/withAuth';

function History() {

    const { getHistoryOfUser } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([]);
    const routeTo = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch {
                setMeetings([]);
            }
        }

        fetchHistory();
    }, [])

    let formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0")
        const year = date.getFullYear();
        return `${day}/${month}/${year}`
    }

    return (
        <div className="appPage">
            <div className="navBar">
                <h2>{APP_NAME} — History</h2>
                <div className="navActions">
                    <IconButton sx={{ color: 'white' }} onClick={() => routeTo("/home")}>
                        <HomeIcon />
                    </IconButton>
                    <Button
                        variant="outlined"
                        sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}
                        onClick={() => routeTo("/home")}
                    >
                        Back to Home
                    </Button>
                </div>
            </div>

            <div className="historyContainer">
                {meetings.length === 0 ? (
                    <p className="historyEmpty">No meetings yet. Join a call from the home page to see it here.</p>
                ) : (
                    <div className="historyList">
                        {meetings.map((e, i) => (
                            <Card key={i} variant="outlined" className="historyCard">
                                <CardContent>
                                    <Typography sx={{ fontSize: 16, fontWeight: 500 }} gutterBottom>
                                        Meeting code: {e.meetingCode}
                                    </Typography>
                                    <Typography sx={{ fontSize: 14 }}>
                                        Date: {formatDate(e.date)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default withAuth(History)
