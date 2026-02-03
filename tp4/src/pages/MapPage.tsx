import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { Map as MapIcon, LocationOn, Store, Navigation } from '@mui/icons-material';
import { Store as StoreType } from '../types';

const STORES: StoreType[] = [
  { id: 1, name: 'Vélo Shop Alès Centre', address: 'Place de la Mairie, 30100 Alès', distance: '0.5 km' },
  { id: 2, name: 'Cycles Pro', address: 'Avenue Pierre Mendès, 30100 Alès', distance: '1.2 km' },
  { id: 3, name: 'Sport & Vélo', address: 'Route de Nîmes, 30100 Alès', distance: '2.8 km' },
];

export default function MapPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <MapIcon sx={{ fontSize: 32, mr: 1.5, color: 'success.main' }} />
          <Typography
            variant="h2"
            sx={{
              background: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Carte des Magasins
          </Typography>
        </Box>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Localisez nos points de vente partenaires autour de vous
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', lg: 'row' } }}>
        <Box sx={{ flex: '2.5 1 0%', minWidth: 0 }}>
          <Card
            sx={{
              height: 500,
              boxShadow: '0px 8px 24px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.08)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <Box sx={{ position: 'relative', height: '100%', width: '100%' }}>
              <iframe
                title="Magasins - Alès"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d45823.719234046795!2d4.0492624922752976!3d44.12498409716958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2sfr!4v1770108943757!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Box>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 0%', minWidth: 0, maxWidth: { xs: '100%', lg: 420 } }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="h6" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Store /> Magasins à proximité
            </Typography>

            {STORES.map((store) => (
              <Card
                key={store.id}
                sx={{
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateX(8px)',
                    boxShadow: '0px 8px 24px rgba(0,0,0,0.12)',
                    borderColor: 'success.main',
                  },
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <LocationOn sx={{ color: 'success.main', mt: 0.5 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        {store.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {store.address}
                      </Typography>
                      <Chip
                        label={store.distance}
                        size="small"
                        color="success"
                        variant="outlined"
                        sx={{ mt: 1 }}
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>

      <Card
        sx={{
          mt: 3,
          background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
          color: 'white',
          boxShadow: '0px 8px 24px rgba(16, 185, 129, 0.3)',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Navigation sx={{ fontSize: 32 }} />
            <Box>
              <Typography variant="h6" fontWeight={600}>
                Intégration Google Maps
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Cette page simule l'emplacement d'une carte Google Maps. En production, utilisez l'API Google Maps
                pour afficher une carte interactive avec géolocalisation en temps réel.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
