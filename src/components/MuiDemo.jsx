import React from 'react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

export default function MuiDemo(){
  return (
    <div className="space-y-4">
      <div className="text-lg font-semibold">Material UI Demo</div>
      <Card>
        <CardContent>
          <Typography variant="h5">MUI Button</Typography>
          <Typography variant="body2" color="text.secondary">This demonstrates MUI integration.</Typography>
          <div style={{marginTop:12}}>
            <Button variant="contained">Primary</Button>
            <Button style={{marginLeft:8}} variant="outlined">Outline</Button>
          </div>
        </CardContent>
      </Card>
      <div className="text-sm text-muted">Note: Install node modules to try MUI locally.</div>
    </div>
  )
}
