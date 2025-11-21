import AsyncCheckbox from "@/components/AsyncCheckbox";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export default function Home() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          React 19 + Next.js + MUI
        </Typography>
        <AsyncCheckbox />
      </Box>
    </Container>
  );
}
