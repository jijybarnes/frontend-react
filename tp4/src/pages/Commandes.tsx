import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  Grid,
  Alert,
  Snackbar,
  InputAdornment,
  Chip,
} from '@mui/material';
import { DirectionsBike, ShoppingCart, CheckCircle } from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { OrderFormData, Order, TailleOption } from '@/types';

const orderSchema = z.object({
  modele: z.string().min(2, 'Le modèle doit contenir au moins 2 caractères'),
  taille: z.enum(['S', 'M', 'L', 'XL'], {
    errorMap: () => ({ message: 'Veuillez sélectionner une taille' }),
  }),
  couleur: z.string().min(2, 'La couleur doit contenir au moins 2 caractères'),
  nombre: z.coerce
    .number()
    .min(1, 'Le nombre doit être au moins 1')
    .max(100, 'Maximum 100 vélos par commande'),
});

const TAILLES: TailleOption[] = [
  { value: 'S', label: 'Small (S)', description: '155-165 cm' },
  { value: 'M', label: 'Medium (M)', description: '165-175 cm' },
  { value: 'L', label: 'Large (L)', description: '175-185 cm' },
  { value: 'XL', label: 'Extra Large (XL)', description: '185-195 cm' },
];

export default function Commandes() {
  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);
  const [orders, setOrders] = useState<Order[]>([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      modele: '',
      taille: 'M',
      couleur: '',
      nombre: 1,
    },
  });

  const onSubmit = async (data: OrderFormData): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newOrder: Order = {
      id: Date.now(),
      ...data,
      date: new Date().toLocaleDateString('fr-FR'),
      status: 'En cours',
    };
    
    setOrders([newOrder, ...orders]);
    setOpenSnackbar(true);
    reset();
  };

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
          <ShoppingCart sx={{ fontSize: 32, mr: 1.5, color: 'secondary.main' }} />
          <Typography
            variant="h2"
            sx={{
              background: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Nouvelle Commande
          </Typography>
        </Box>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Passez votre commande de vélos en quelques clics
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              boxShadow: '0px 8px 24px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <DirectionsBike sx={{ fontSize: 28, mr: 1.5, color: 'primary.main' }} />
                <Typography variant="h5" fontWeight={600}>
                  Formulaire de commande
                </Typography>
              </Box>

              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Controller
                      name="modele"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Modèle du vélo"
                          placeholder="Ex: VTT Pro Carbon 2024"
                          error={!!errors.modele}
                          helperText={errors.modele?.message}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <DirectionsBike color="action" />
                              </InputAdornment>
                            ),
                          }}
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Controller
                      name="taille"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          select
                          label="Taille du cadre"
                          error={!!errors.taille}
                          helperText={errors.taille?.message}
                        >
                          {TAILLES.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              <Box>
                                <Typography variant="body1">{option.label}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {option.description}
                                </Typography>
                              </Box>
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Controller
                      name="couleur"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Couleur"
                          placeholder="Ex: Noir mat"
                          error={!!errors.couleur}
                          helperText={errors.couleur?.message}
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Controller
                      name="nombre"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="number"
                          label="Quantité"
                          error={!!errors.nombre}
                          helperText={errors.nombre?.message}
                          inputProps={{ min: 1, max: 100 }}
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="secondary"
                      fullWidth
                      size="large"
                      disabled={isSubmitting}
                      startIcon={<ShoppingCart />}
                      sx={{
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        boxShadow: '0px 4px 16px rgba(249, 115, 22, 0.3)',
                        '&:hover': {
                          boxShadow: '0px 8px 24px rgba(249, 115, 22, 0.4)',
                        },
                      }}
                    >
                      {isSubmitting ? 'Commande en cours...' : 'Valider la commande'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              boxShadow: '0px 8px 24px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Commandes récentes
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                {orders.length === 0 ? 'Aucune commande pour le moment' : `${orders.length} commande(s)`}
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {orders.map((order) => (
                  <Card
                    key={order.id}
                    variant="outlined"
                    sx={{
                      borderColor: 'divider',
                      transition: 'all 0.2s',
                      '&:hover': {
                        borderColor: 'secondary.main',
                        boxShadow: '0px 4px 12px rgba(249, 115, 22, 0.15)',
                      },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Typography variant="h6" fontWeight={600}>
                          {order.modele}
                        </Typography>
                        <Chip
                          label={order.status}
                          color="success"
                          size="small"
                          icon={<CheckCircle />}
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Taille {order.taille} • {order.couleur} • {order.nombre} unité(s)
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {order.date}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          variant="filled"
          sx={{ boxShadow: '0px 8px 24px rgba(0,0,0,0.15)' }}
        >
          Commande passée avec succès ! 🎉
        </Alert>
      </Snackbar>
    </Box>
  );
}
