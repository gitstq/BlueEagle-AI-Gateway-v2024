/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 * 
 * 官方网站: https://ahg.codes
 */

import OpenAI from 'openai';

// 配置API密钥和Base URL
// Configure API Key and Base URL
const API_KEY = 'YOUR_API_KEY_HERE';  // 替换为您的API密钥
const BASE_URL = 'https://ahg.codes/v1';

const openai = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL
});

/**
 * 基础对话示例 | Basic Chat Completion Example
 */
async function chatCompletion() {
  console.log('='.repeat(50));
  console.log('基础对话示例 | Basic Chat Completion');
  console.log('='.repeat(50));
  
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: 'Hello! Can you introduce yourself?' }
      ]
    });

    console.log(`Model: ${completion.model}`);
    console.log(`Response: ${completion.choices[0].message.content}`);
    console.log();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Claude模型示例 | Claude Model Example
 */
async function chatWithClaude() {
  console.log('='.repeat(50));
  console.log('Claude模型示例 | Claude Model Example');
  console.log('='.repeat(50));
  
  try {
    const completion = await openai.chat.completions.create({
      model: 'claude-3-5-sonnet-20241022',
      messages: [
        { role: 'user', content: 'What is the capital of France?' }
      ]
    });

    console.log(`Model: ${completion.model}`);
    console.log(`Response: ${completion.choices[0].message.content}`);
    console.log();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * Gemini模型示例 | Gemini Model Example
 */
async function chatWithGemini() {
  console.log('='.repeat(50));
  console.log('Gemini模型示例 | Gemini Model Example');
  console.log('='.repeat(50));
  
  try {
    const completion = await openai.chat.completions.create({
      model: 'gemini-1.5-pro',
      messages: [
        { role: 'user', content: 'Explain quantum computing in simple terms.' }
      ]
    });

    console.log(`Model: ${completion.model}`);
    console.log(`Response: ${completion.choices[0].message.content}`);
    console.log();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * 流式对话示例 | Streaming Chat Example
 */
async function streamChat() {
  console.log('='.repeat(50));
  console.log('流式对话示例 | Streaming Chat');
  console.log('='.repeat(50));
  
  try {
    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'user', content: 'Write a short poem about AI.' }
      ],
      stream: true
    });

    console.log('Response: ');
    for await (const chunk of stream) {
      if (chunk.choices[0]?.delta?.content) {
        process.stdout.write(chunk.choices[0].delta.content);
      }
    }
    console.log('\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

/**
 * 列出可用模型 | List Available Models
 */
async function listModels() {
  console.log('='.repeat(50));
  console.log('可用模型列表 | Available Models');
  console.log('='.repeat(50));
  
  try {
    const models = await openai.models.list();
    models.data.slice(0, 10).forEach(model => {
      console.log(`- ${model.id}`);
    });
    console.log();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// 主函数 | Main Function
async function main() {
  console.log('🦅 蓝鹰AI网关 - Node.js示例');
  console.log('🦅 BlueEagle AI Gateway - Node.js Examples');
  console.log('-'.repeat(50));

  // 列出模型
  // await listModels();

  // 基础对话
  await chatCompletion();

  // Claude模型
  // await chatWithClaude();

  // Gemini模型
  // await chatWithGemini();

  // 流式对话
  // await streamChat();
}

main().catch(console.error);
