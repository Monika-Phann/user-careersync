import { styled } from '@mui/material/styles'
import { Box, Container } from '@mui/material'

export const HeroSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  minHeight: '70vh',
  display: 'grid',
  placeItems: 'center',
  padding: '80px 0 50px',
  color: '#fff',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(180deg, rgba(5, 23, 58, 0.8), rgba(5, 23, 58, 0.8)),
      url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80')
        center/cover no-repeat`,
    zIndex: 1,
  },
  '@media (max-width: 900px)': {
    padding: '70px 0 40px',
  },
}))

export const HeroContent = styled(Container)({
  position: 'relative',
  zIndex: 2,
  display: 'grid',
  gap: '24px',
  justifyItems: 'center',
  textAlign: 'center',
})

export const HeroButtons = styled(Box)({
  display: 'flex',
  gap: '12px',
  flexWrap: 'wrap',
  justifyContent: 'center',
})

export const Section = styled(Box)({
  padding: '72px 0',
  '@media (max-width: 900px)': {
    padding: '48px 0',
  },
})

export const StatsContainer = styled(Box)({
  display: 'flex',
  gap: '24px',
  justifyContent: 'center',
  flexWrap: 'wrap',
})

export const StatCard = styled(Box)(({ theme }) => ({
  background: '#fff',
  color: theme.palette.text.primary,
  borderRadius: 12,
  padding: '18px 20px',
  minWidth: 170,
  boxShadow: theme.shadows[1],
  '& h3': {
    margin: 0,
    fontSize: '28px',
    color: theme.palette.primary.main,
  },
  '& p': {
    margin: '4px 0 0',
    color: theme.palette.text.secondary,
  },
}))

export const FeatureGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
  gap: '16px',
})

export const FeatureCardImage = styled('img')({
  width: '100%',
  height: 200,
  objectFit: 'cover',
  objectPosition: 'center',
  borderRadius: 14,
  marginBottom: 12,
  display: 'block',
})

export const StepsGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '14px',
})

export const StepCard = styled(Box)(({ theme }) => ({
  padding: '18px',
  textAlign: 'center',
  background: '#fff',
  border: `1px solid ${theme.palette.grey[200]}`,
  borderRadius: 16,
  boxShadow: theme.shadows[1],
}))

export const StepNumber = styled(Box)(({ theme }) => ({
  width: 48,
  height: 48,
  borderRadius: '50%',
  background: theme.palette.secondary.light,
  color: theme.palette.secondary.main,
  display: 'grid',
  placeItems: 'center',
  fontWeight: 800,
  margin: '0 auto 12px',
}))

export const CTACard = styled(Box)(({ theme }) => ({
  background: '#fff',
  padding: '30px',
  borderRadius: 18,
  border: `1px solid ${theme.palette.grey[200]}`,
  boxShadow: theme.shadows[1],
  display: 'grid',
  gap: '18px',
  textAlign: 'center',
}))

