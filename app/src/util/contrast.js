import {
  BLUE_WEIGHT,
  CHANNEL_MAX,
  FLARE,
  GAMMA,
  GAMMA_OFFSET,
  GAMMA_SCALE,
  GREEN_WEIGHT,
  HEX_RADIX,
  LINEAR_DIVISOR,
  LINEAR_LIMIT,
  RED_WEIGHT,
  SHORT_HEX_LENGTH,
} from '../constants/contrast.js'

function channels(colour) {
  const digits = colour.replace('#', '')
  const pairs = digits.length === SHORT_HEX_LENGTH ? [...digits].map((digit) => digit + digit) : digits.match(/../g)
  return pairs.map((pair) => parseInt(pair, HEX_RADIX) / CHANNEL_MAX)
}

function linear(channel) {
  return channel <= LINEAR_LIMIT ? channel / LINEAR_DIVISOR : ((channel + GAMMA_OFFSET) / GAMMA_SCALE) ** GAMMA
}

function luminance(colour) {
  const [red, green, blue] = channels(colour).map(linear)
  return RED_WEIGHT * red + GREEN_WEIGHT * green + BLUE_WEIGHT * blue
}

export function contrastRatio(one, other) {
  const [lighter, darker] = [luminance(one), luminance(other)].sort((a, b) => b - a)
  return (lighter + FLARE) / (darker + FLARE)
}
