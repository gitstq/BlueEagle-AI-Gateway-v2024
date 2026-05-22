#!/usr/bin/env python3
"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

官方网站: https://ahg.codes
"""

from openai import OpenAI

# 配置API密钥和Base URL
# Configure API Key and Base URL
API_KEY = "YOUR_API_KEY_HERE"  # 替换为您的API密钥
BASE_URL = "https://ahg.codes/v1"

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL
)


def chat_completion():
    """基础对话示例 | Basic Chat Completion Example"""
    print("=" * 50)
    print("基础对话示例 | Basic Chat Completion")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello! Can you introduce yourself?"}
        ]
    )
    
    print(f"Model: {response.model}")
    print(f"Response: {response.choices[0].message.content}")
    print()


def chat_with_claude():
    """Claude模型示例 | Claude Model Example"""
    print("=" * 50)
    print("Claude模型示例 | Claude Model Example")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "What is the capital of France?"}
        ]
    )
    
    print(f"Model: {response.model}")
    print(f"Response: {response.choices[0].message.content}")
    print()


def chat_with_gemini():
    """Gemini模型示例 | Gemini Model Example"""
    print("=" * 50)
    print("Gemini模型示例 | Gemini Model Example")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="gemini-1.5-pro",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ]
    )
    
    print(f"Model: {response.model}")
    print(f"Response: {response.choices[0].message.content}")
    print()


def stream_chat():
    """流式对话示例 | Streaming Chat Example"""
    print("=" * 50)
    print("流式对话示例 | Streaming Chat")
    print("=" * 50)
    
    stream = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": "Write a short poem about AI."}
        ],
        stream=True
    )
    
    print("Response: ", end="")
    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="")
    print("\n")


def list_models():
    """列出可用模型 | List Available Models"""
    print("=" * 50)
    print("可用模型列表 | Available Models")
    print("=" * 50)
    
    models = client.models.list()
    for model in models.data[:10]:  # 只显示前10个
        print(f"- {model.id}")
    print()


if __name__ == "__main__":
    print("🦅 蓝鹰AI网关 - Python示例")
    print("🦅 BlueEagle AI Gateway - Python Examples")
    print("-" * 50)
    
    try:
        # 列出模型
        # list_models()
        
        # 基础对话
        chat_completion()
        
        # Claude模型
        # chat_with_claude()
        
        # Gemini模型
        # chat_with_gemini()
        
        # 流式对话
        # stream_chat()
        
    except Exception as e:
        print(f"Error: {e}")
        print("请确保已设置正确的API密钥 | Please ensure you have set the correct API key")
