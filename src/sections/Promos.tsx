import { Box, Button, HStack, Heading, SimpleGrid, Stack, Text, VStack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { TbCircleCheck, TbFlame } from 'react-icons/tb'
import { Container } from '@/components/Container'
import { SectionTitle } from '@/components/SectionTitle'
import { fadeInUp, staggerContainer } from '@/animations/variants'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { PROMOS, type Promo } from '@/data/promos'

const MotionSimpleGrid = motion.create(SimpleGrid)
const MotionBox = motion.create(Box)

// Amarillo del sol del logo nuevo
const PROMO_YELLOW = '#FFC92B'

const PromoCard = ({ promo }: { promo: Promo }) => {
  const Icon = promo.icon
  return (
    <MotionBox variants={fadeInUp} h="full">
    <Box
      h="full"
      position="relative"
      borderRadius="xl3"
      p={{ base: 6, md: 8 }}
      bgGradient="linear-gradient(160deg, rgba(0,139,244,0.16) 0%, rgba(13,17,23,0.95) 55%)"
      borderWidth="1px"
      borderColor="rgba(255,201,43,0.35)"
      boxShadow="0 24px 60px -24px rgba(0,139,244,0.45)"
      overflow="hidden"
      transition="all 0.35s cubic-bezier(0.22, 1, 0.36, 1)"
      _hover={{
        transform: 'translateY(-6px)',
        borderColor: 'rgba(255,201,43,0.7)',
        boxShadow: '0 30px 70px -24px rgba(255,201,43,0.30)',
      }}
    >
      {/* Icono grande de fondo */}
      <Box position="absolute" right={-6} top={-6} opacity={0.07} pointerEvents="none">
        <Icon size={200} />
      </Box>

      <Stack gap={5} position="relative">
        <HStack justify="space-between" align="flex-start" gap={3}>
          <HStack
            gap={1.5}
            px={3}
            py={1}
            borderRadius="full"
            bg={PROMO_YELLOW}
            color="#111"
            fontWeight="800"
            fontSize="xs"
            letterSpacing="0.12em"
            textTransform="uppercase"
            boxShadow="0 0 18px rgba(255,201,43,0.45)"
          >
            <TbFlame size={14} />
            <Text>Promo</Text>
          </HStack>
          <Text fontSize="xs" fontWeight="700" letterSpacing="0.12em" textTransform="uppercase" color="brand.300">
            {promo.tag}
          </Text>
        </HStack>

        <HStack gap={4} align="center">
          <Box
            flexShrink={0}
            boxSize={14}
            borderRadius="xl"
            bg="rgba(0,139,244,0.15)"
            borderWidth="1px"
            borderColor="border.accent"
            display="grid"
            placeItems="center"
            color="brand.300"
          >
            <Icon size={30} />
          </Box>
          <Box>
            <Heading as="h3" fontSize={{ base: 'xl', md: '2xl' }} fontWeight="800" lineHeight="1.15" color="fg.default">
              {promo.title}
            </Heading>
            <Text fontSize="sm" color="fg.muted" mt={1}>
              {promo.subtitle}
            </Text>
          </Box>
        </HStack>

        <VStack align="stretch" gap={2.5}>
          {promo.includes.map((item) => (
            <HStack key={item} gap={2.5} align="flex-start">
              <Box color="whatsapp.400" mt="2px" flexShrink={0}>
                <TbCircleCheck size={18} />
              </Box>
              <Text fontSize="sm" color="fg.default">
                {item}
              </Text>
            </HStack>
          ))}
        </VStack>

        <Box pt={2} borderTopWidth="1px" borderColor="border.subtle">
          <HStack align="baseline" gap={2} mt={3}>
            <Text fontSize="md" fontWeight="700" color="fg.muted">
              {promo.pricePrefix}
            </Text>
            <Text
              fontFamily="heading"
              fontSize={{ base: '4xl', md: '5xl' }}
              fontWeight="900"
              lineHeight="1"
              letterSpacing="-0.03em"
              color={PROMO_YELLOW}
              textShadow="0 0 24px rgba(255,201,43,0.35)"
            >
              {promo.price}
            </Text>
          </HStack>
          <Text fontSize="xs" color="fg.subtle" mt={2}>
            {promo.conditions}
          </Text>
        </Box>

        <Button
          as="a"
          // @ts-expect-error chakra anchor
          href={buildWhatsAppUrl(promo.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          w="full"
          py={7}
          bg="whatsapp.500"
          color="fg.default"
          fontWeight="700"
          borderRadius="full"
          boxShadow="0 14px 35px -10px rgba(34,197,94,0.25)"
          _hover={{ bg: 'whatsapp.600', transform: 'translateY(-2px)' }}
          transition="all 0.25s ease"
        >
          <FaWhatsapp style={{ marginRight: 8 }} size={20} />
          Quiero esta promo
        </Button>
      </Stack>
    </Box>
    </MotionBox>
  )
}

export const Promos = () => {
  return (
    <Box as="section" id="promos" py={{ base: 16, md: 24 }} position="relative" scrollMarginTop="80px">
      <Box
        position="absolute"
        inset={0}
        bg="radial-gradient(ellipse at 50% 0%, rgba(255,201,43,0.08) 0%, transparent 60%)"
        pointerEvents="none"
      />
      <Container position="relative">
        <SectionTitle
          eyebrow="Promos de temporada"
          title="Promociones vigentes"
          subtitle="Escribinos por WhatsApp, mencioná la promo y coordinamos el día."
        />

        <MotionSimpleGrid
          columns={{ base: 1, md: 2 }}
          gap={{ base: 6, md: 8 }}
          maxW="5xl"
          mx="auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {PROMOS.map((p) => (
            <PromoCard key={p.id} promo={p} />
          ))}
        </MotionSimpleGrid>
      </Container>
    </Box>
  )
}
