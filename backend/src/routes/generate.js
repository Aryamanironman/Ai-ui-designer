import express from 'express'
import { z } from 'zod'
import { buildUiPrompt } from '../llm/prompt.js'
import { callNvidiaChatCompletion } from '../llm/nvidiaClient.js'
import { extractAndValidateModelJson } from '../llm/responseValidator.js'

export const generateRouter = express.Router()

const GenerateBody = z.object({
  prompt: z.string().min(1).max(4000),
  componentType: z.string().min(1).max(64).optional(),
  theme: z.enum(['dark', 'light']).optional(),
})

generateRouter.post('/generate', async (req, res) => {
  const parsed = GenerateBody.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).send('Invalid request body.')
  }

  const { prompt, componentType = 'card', theme = 'dark' } = parsed.data

  try {
    const llmPrompt = buildUiPrompt({ prompt, componentType, theme })
    const rawText = await callNvidiaChatCompletion(llmPrompt)
    const payload = extractAndValidateModelJson(rawText)
    return res.json(payload)
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return res.status(500).send(err?.message || 'Generation failed.')
  }
})

