import { Container, Typography } from '@mui/material'
import Button from '../../components/UI/Button/Button'
import SectionHeading from '../../components/UI/SectionHeading/SectionHeading'
import Card from '../../components/UI/Card/Card'
import { stats, steps } from '../../data/content'
import {
  HeroSection,
  HeroContent,
  HeroButtons,
  Section,
  StatsContainer,
  StatCard,
  FeatureGrid,
  FeatureCardImage,
  StepsGrid,
  StepCard,
  StepNumber,
  CTACard,
} from './Home.styles'

function Home() {
  return (
    <>
      <HeroSection>
        <HeroContent>
          <Typography variant="h1" component="h1">
            Experience Careers Through Professional Shadowing
          </Typography>
          <HeroButtons>
            <Button to="/programs" variant="primary">
              Explore Shadowing Program
            </Button>
            <Button to="/register" variant="secondary">
              Become a Mentor
            </Button>
          </HeroButtons>
        </HeroContent>
      </HeroSection>

      <Section>
        <Container maxWidth="lg">
          <StatsContainer>
            {stats.map((stat) => (
              <StatCard key={stat.label}>
                <Typography variant="h3" component="h3">
                  {stat.value}
                </Typography>
                <Typography variant="body1">{stat.label}</Typography>
              </StatCard>
            ))}
          </StatsContainer>
        </Container>
      </Section>

      <Section>
        <Container maxWidth="lg">
          <FeatureGrid>
            <Card>
              <FeatureCardImage
                src="https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=900&q=80"
                alt="Shadowing"
              />
              <Typography variant="body1" color="text.secondary">
                Connect with industry professionals and gain real-world insights through our comprehensive job
                shadowing platform. Discover careers and learn from experienced mentors.
              </Typography>
            </Card>
            <Card>
              <FeatureCardImage
                src="https://images.unsplash.com/photo-1507209696998-3c532be9b2b9?auto=format&fit=crop&w=900&q=80"
                alt="Mentor meeting"
              />
              <Typography variant="body1" color="text.secondary">
                Join hundreds of students who have gained valuable career insights through our professional
                shadowing program.
              </Typography>
            </Card>
          </FeatureGrid>
        </Container>
      </Section>

      <Section>
        <Container maxWidth="lg">
          <SectionHeading
            title="Job Shadowing work"
            subtitle="Your journey to career discovery in three simple steps"
          />
          <StepsGrid>
            {steps.map((step, index) => (
              <StepCard key={step.title}>
                <StepNumber>{String(index + 1).padStart(2, '0')}</StepNumber>
                <Typography variant="h4" component="h4" sx={{ margin: '6px 0' }}>
                  {step.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {step.description}
                </Typography>
              </StepCard>
            ))}
          </StepsGrid>
        </Container>
      </Section>

      <Section>
        <Container maxWidth="lg">
          <CTACard>
            <Typography variant="h3" component="h3">
              Ready to shadow your career future?
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Join hundreds of students who have gained valuable career insights through our professional shadowing
              program.
            </Typography>
            <Button to="/programs">Explore Shadowing Program</Button>
          </CTACard>
        </Container>
      </Section>
    </>
  )
}

export default Home

