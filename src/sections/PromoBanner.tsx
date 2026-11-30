import { Box, Button, HStack, Heading, IconButton, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { TbChevronLeft, TbChevronRight, TbCircleCheck, TbFlame } from 'react-icons/tb'
import { Container } from '@/components/Container'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { PROMOS, type Promo } from '@/data/promos'

const MotionBox = motion.create(Box)

// Amarillo del sol del logo nuevo
const YELLOW = '#FFC92B'
const AUTOPLAY_MS = 7000
const SWIPE_THRESHOLD = 60

// Permite compartir un link que abra el banner en una promo puntual: /?promo=rodamientos-drean
const getInitialIndex = () => {
  if (typeof window === 'undefined') return 0
  const id = new URLSearchParams(window.location.search).get('promo')
  const i = PROMOS.findIndex((p) => p.id === id)
  return i >= 0 ? i : 0
}

const Slide = ({ promo }: { promo: Promo }) => (
  <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 6, lg: 10 }} alignItems="center">
    {/* Imagen */}
    <Box position="relative" order={{ base: -1, lg: 1 }} h={{ base: '210px', md: '290px', lg: '360px' }}>
      <Box
        position="absolute"
        inset="10%"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(0,139,244,0.45) 0%, transparent 70%)"
        filter="blur(30px)"
      />
      <Image
        src={promo.image}
        alt={promo.imageAlt}
        position="relative"
        w="full"
        h="full"
        objectFit="contain"
        draggable={false}
      />
      {promo.detailImage && (
        <Box
          position="absolute"
          left={{ base: 0, lg: 2 }}
          bottom={{ base: 0, lg: 2 }}
          w={{ base: '120px', md: '170px', lg: '200px' }}
          borderRadius="xl"
          overflow="hidden"
          borderWidth="2px"
          borderColor="rgba(255,201,43,0.6)"
          boxShadow="0 18px 40px -12px rgba(0,0,0,0.7)"
          transform="rotate(-4deg)"
        >
          <Image src={promo.detailImage} alt={promo.detailImageAlt ?? ''} w="full" display="block" draggable={false} />
        </Box>
      )}
    </Box>

    {/* Texto */}
    <Stack gap={{ base: 4, md: 5 }}>
      <HStack gap={3} flexWrap="wrap">
        <HStack
          gap={1.5}
          px={3}
          py={1}
          borderRadius="full"
          bg={YELLOW}
          color="#111"
          boxShadow="0 0 18px rgba(255,201,43,0.45)"
        >
          <TbFlame size={14} />
          <Text fontSize="xs" fontWeight="800" letterSpacing="0.12em" textTransform="uppercase">
            Promo
          </Text>
        </HStack>
        <Text fontSize="xs" fontWeight="700" letterSpacing="0.14em" textTransform="uppercase" color="brand.300">
          {promo.tag}
        </Text>
      </HStack>

      <Box>
        <Heading
          as="h2"
          fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }}
          fontWeight="900"
          lineHeight="1.02"
          letterSpacing="-0.03em"
          color="fg.default"
          textTransform="uppercase"
        >
          {promo.title}
        </Heading>
        <Text fontSize={{ base: 'md', md: 'lg' }} color="brand.300" fontWeight="600" mt={2}>
          {promo.subtitle}
        </Text>
      </Box>

      <Stack gap={2}>
        {promo.includes.map((item) => (
          <HStack key={item} gap={2.5}>
            <Box color="whatsapp.400" flexShrink={0}>
              <TbCircleCheck size={18} />
            </Box>
            <Text fontSize={{ base: 'sm', md: 'md' }} color="fg.default">
              {item}
            </Text>
          </HStack>
        ))}
      </Stack>

      <HStack align="baseline" gap={2}>
        <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="800" color="fg.default" textTransform="uppercase">
          {promo.pricePrefix}
        </Text>
        <Text
          fontFamily="heading"
          fontSize={{ base: '5xl', md: '6xl' }}
          fontWeight="900"
          lineHeight="1"
          letterSpacing="-0.03em"
          color={YELLOW}
          textShadow="0 0 28px rgba(255,201,43,0.40)"
        >
          {promo.price}
        </Text>
      </HStack>

      <Box>
        <Button
          as="a"
          // @ts-expect-error chakra anchor
          href={buildWhatsAppUrl(promo.whatsappMessage)}
          data-promo={promo.id}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          w={{ base: 'full', sm: 'auto' }}
          px={8}
          py={7}
          bg="whatsapp.500"
          color="fg.default"
          fontWeight="700"
          borderRadius="full"
          boxShadow="0 14px 35px -10px rgba(34,197,94,0.35)"
          _hover={{ bg: 'whatsapp.600', transform: 'translateY(-2px)' }}
          transition="all 0.25s ease"
        >
          <FaWhatsapp style={{ marginRight: 8 }} size={20} />
          Quiero esta promo
        </Button>
        <Text fontSize="xs" color="fg.subtle" mt={3}>
          {promo.conditions}
        </Text>
      </Box>
    </Stack>
  </SimpleGrid>
)

export const PromoBanner = () => {
  const [index, setIndex] = useState(getInitialIndex)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const total = PROMOS.length

  const go = useCallback(
    (step: number) => {
      setDirection(step)
      setIndex((i) => (i + step + total) % total)
    },
    [total],
  )

  useEffect(() => {
    if (paused || reduceMotion || total < 2) return
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [index, paused, reduceMotion, total, go])

  const promo = PROMOS[index]

  return (
    <Box
      as="section"
      id="promos"
      aria-roledescription="carrusel"
      aria-label="Promociones"
      position="relative"
      pt={{ base: 24, md: 28 }}
      pb={{ base: 4, md: 6 }}
      bg="gradients.hero"
      overflow="hidden"
    >
      <Container position="relative">
        <Box
          position="relative"
          borderRadius="xl3"
          borderWidth="1px"
          borderColor="rgba(255,201,43,0.35)"
          bg="linear-gradient(125deg, #04224D 0%, #0A1428 45%, #0D1117 100%)"
          boxShadow="0 30px 80px -30px rgba(0,139,244,0.55)"
          overflow="hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Brillos de fondo */}
          <Box
            position="absolute"
            top="-30%"
            right="-10%"
            boxSize="520px"
            borderRadius="full"
            bg="radial-gradient(circle, rgba(255,201,43,0.14) 0%, transparent 65%)"
            pointerEvents="none"
          />
          <Box
            position="absolute"
            inset={0}
            opacity={0.5}
            backgroundImage="radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)"
            backgroundSize="28px 28px"
            pointerEvents="none"
          />

          <Box
            position="relative"
            px={{ base: 5, md: 10, lg: 16 }}
            pt={{ base: 6, md: 10 }}
            pb={{ base: 14, md: 14 }}
            minH={{ lg: '470px' }}
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <MotionBox
                key={promo.id}
                custom={direction}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag={total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -SWIPE_THRESHOLD) go(1)
                  else if (info.offset.x > SWIPE_THRESHOLD) go(-1)
                }}
                role="group"
                aria-roledescription="promo"
                aria-label={`${index + 1} de ${total}: ${promo.title}`}
              >
                <Slide promo={promo} />
              </MotionBox>
            </AnimatePresence>
          </Box>

          {total > 1 && (
            <>
              <HStack position="absolute" bottom={5} left="50%" transform="translateX(-50%)" gap={2}>
                {PROMOS.map((p, i) => (
                  <Box
                    key={p.id}
                    as="button"
                    aria-label={`Ver promo ${i + 1}: ${p.title}`}
                    aria-current={i === index}
                    onClick={() => {
                      setDirection(i > index ? 1 : -1)
                      setIndex(i)
                    }}
                    h={2.5}
                    w={i === index ? 8 : 2.5}
                    borderRadius="full"
                    bg={i === index ? YELLOW : 'rgba(255,255,255,0.3)'}
                    transition="all 0.3s ease"
                    cursor="pointer"
                    _hover={{ bg: i === index ? YELLOW : 'rgba(255,255,255,0.55)' }}
                  />
                ))}
              </HStack>

              {[
                { step: -1, label: 'Promo anterior', icon: TbChevronLeft, side: { left: 3 } },
                { step: 1, label: 'Promo siguiente', icon: TbChevronRight, side: { right: 3 } },
              ].map(({ step, label, icon: Icon, side }) => (
                <IconButton
                  key={label}
                  aria-label={label}
                  onClick={() => go(step)}
                  display={{ base: 'none', lg: 'inline-flex' }}
                  position="absolute"
                  top="50%"
                  transform="translateY(-50%)"
                  {...side}
                  size="sm"
                  borderRadius="full"
                  bg="rgba(255,255,255,0.06)"
                  borderWidth="1px"
                  borderColor="border.subtle"
                  color="fg.default"
                  _hover={{ bg: 'rgba(255,201,43,0.15)', borderColor: 'rgba(255,201,43,0.5)' }}
                >
                  <Icon size={18} />
                </IconButton>
              ))}
            </>
          )}
        </Box>
      </Container>
    </Box>
  )
}
