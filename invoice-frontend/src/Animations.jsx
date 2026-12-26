import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';

export default function Animations() {
  const loading = true;
  return (
    <Box sx={{ width: "90%",
		m:"7px",
		'& .MuiSkeleton-root': {
          bgcolor: '##977A7A',
        },
	}}>
     <Typography variant="h3">{loading ? <Skeleton /> : 'h1'}</Typography>
     <Typography variant="h3">{loading ? <Skeleton  /> : 'h1'}</Typography>
	<Typography variant="h3">{loading ? <Skeleton  animation="wave"/> : 'h1'}</Typography>
	<Typography variant="h3">{loading ? <Skeleton animation = {false} /> : 'h1'}</Typography>
    </Box>
  );
}
