#!/bin/bash
# 蓝鹰AI网关 - cURL调用示例
# BlueEagle AI Gateway - cURL Usage Example
#
# 官方网站: https://ahg.codes

API_KEY="YOUR_API_KEY_HERE"  # 替换为您的API密钥
BASE_URL="https://ahg.codes/v1"

echo "🦅 蓝鹰AI网关 - cURL示例"
echo "🦅 BlueEagle AI Gateway - cURL Examples"
echo "--------------------------------------------------"

# 基础对话示例 | Basic Chat Completion
echo ""
echo "=================================================="
echo "基础对话示例 | Basic Chat Completion"
echo "=================================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello! Can you introduce yourself?"}
    ]
  }' | jq -r '.choices[0].message.content'

# Claude模型示例 | Claude Model Example
echo ""
echo "=================================================="
echo "Claude模型示例 | Claude Model Example"
echo "=================================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "What is the capital of France?"}
    ]
  }' | jq -r '.choices[0].message.content'

# Gemini模型示例 | Gemini Model Example
echo ""
echo "=================================================="
echo "Gemini模型示例 | Gemini Model Example"
echo "=================================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-1.5-pro",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ]
  }' | jq -r '.choices[0].message.content'

# 列出可用模型 | List Available Models
echo ""
echo "=================================================="
echo "可用模型列表 | Available Models"
echo "=================================================="

curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | jq -r '.data[].id' | head -10

echo ""
echo "--------------------------------------------------"
echo "示例完成 | Examples completed"
