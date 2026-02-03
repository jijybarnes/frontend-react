import { Box, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';
import { DirectionsBike, ShoppingCart, Map, TrendingUp } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext.tsx';
import { StatCardProps } from '../types';

const StatCard = ({ title, value, icon: Icon, color, trend }: StatCardProps) => (
  <Card
    sx={{
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0px 8px 24px rgba(0,0,0,0.12)',
      },
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Avatar
          sx={{
            bgcolor: `${color}.light`,
            color: `${color}.dark`,
            width: 56,
            height: 56,
          }}
        >
          <Icon sx={{ fontSize: 28 }} />
        </Avatar>
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', color: 'success.main' }}>
            <TrendingUp sx={{ fontSize: 18, mr: 0.5 }} />
            <Typography variant="caption" fontWeight={600}>
              {trend}
            </Typography>
          </Box>
        )}
      </Box>
      <Typography variant="h4" fontWeight={700} color="text.primary" gutterBottom>
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    </CardContent>
    <Box
      sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 4,
        bgcolor: `${color}.main`,
        opacity: 0.6,
      }}
    />
  </Card>
);

export default function Dashboard() {
  const { session } = useAuth();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box
        sx={{
          mb: 4,
          animation: 'fadeInUp 0.6s ease-out',
          '@keyframes fadeInUp': {
            from: {
              opacity: 0,
              transform: 'translateY(20px)',
            },
            to: {
              opacity: 1,
              transform: 'translateY(0)',
            },
          },
        }}
      >
        <Typography
          variant="h2"
          gutterBottom
          sx={{
            background: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1,
          }}
        >
          Bienvenue, {session?.user?.name || 'Utilisateur'} 👋
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Voici un aperçu de votre activité vélo aujourd'hui
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item component="div" xs={12} sm={6} md={4}>
          <StatCard
            title="Vélos en stock"
            value="247"
            icon={DirectionsBike}
            color="primary"
            trend="+12%"
          />
        </Grid>
        <Grid item component="div" xs={12} sm={6} md={4}>
          <StatCard
            title="Commandes ce mois"
            value="89"
            icon={ShoppingCart}
            color="secondary"
            trend="+8%"
          />
        </Grid>
        <Grid item component="div" xs={12} sm={6} md={4}>
          <StatCard
            title="Magasins partenaires"
            value="15"
            icon={Map}
            color="success"
            trend="+3"
          />
        </Grid>
      </Grid>

      <Card
        sx={{
          mt: 4,
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          color: 'white',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(249, 115, 22, 0.2)',
            filter: 'blur(40px)',
          }}
        />
        <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
          <Typography variant="h4" gutterBottom fontWeight={600}>
            🚴‍♂️ Gestion simplifiée de votre flotte
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 600, lineHeight: 1.8 }}>
            Suivez vos commandes, gérez votre inventaire et localisez vos points de vente depuis une interface unique et intuitive.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
