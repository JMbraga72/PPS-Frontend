import { useMsal } from "@azure/msal-react";
import { useState, useEffect, useRef } from "react";
import { useDebounce } from "use-debounce";
import { PluginMeta, PluginKeys } from "../models/requests/PluginApi";
import * as sdk from "microsoft-cognitiveservices-speech-sdk";
import { FaFileAlt, FaPause, FaPlay } from "react-icons/fa";
import {
  FiImage,
  FiFile,
  FiX,
  FiSend,
  FiSlash,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import Modal from "react-modal";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { useLanguageContext } from "./LanguageContext";
import AudioProcessing from "./AudioProcessing";
import "./styles.css";
import { SessionType } from "../models/SessionType";
import { FeatureStates } from "../models/FeatureStates";
import FeedbackComponent from "./FeedbackComponent";
import { BACKEND_URL } from "../constants";

export interface Message {
  messageId: string; // ID da Mensagem
  text: string;
  files: File[];
  images: string[];
  sender: "user" | "bot" | "websocket";
  agent?: string;
  orch_config_id: string | undefined;
  orch_config_key: string | undefined;
}

interface ChatComponentProps {
  inputEnable: boolean;
  setInputEnable: React.Dispatch<React.SetStateAction<boolean>>;
  activedPlugin: PluginMeta | null;
  pluginKeys: PluginKeys;
  setActivedPlugin: React.Dispatch<React.SetStateAction<PluginMeta | null>>;
  setPluginKeys: React.Dispatch<React.SetStateAction<PluginKeys | null>>;
  selectedLanguage: string;
  darkMode: boolean;
}

function ChatComponent({
  inputEnable,
  setInputEnable,
  activedPlugin,
  pluginKeys,
  selectedLanguage,
  darkMode,
}: ChatComponentProps) {
  const { accounts, instance } = useMsal();
  const [inputText, setInputText] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isUserAtBottom, setIsUserAtBottom] = useState<boolean>(true);
  const [showWebSockets, setShowWebSockets] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // const [pluginRequestData, setPluginRequest] = useState<PluginRequest | null>(null);
  // const [activedPlugin, setActivedPlugin] = useState<PluginMeta | null>(null);
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  const [token, setToken] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  const [isSessionExpired, setIsSessionExpired] = useState<boolean>(false);
  const [isEndChat, setIsEndChat] = useState<boolean>(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [sessionId, setSessionId] = useState("");
  const [isConfigLoaded, setIsConfigLoaded] = useState<boolean>(false); // Track config load state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentPlayingMessageIdRef = useRef<string | null>(null);
  const lastPlayedMessageRef = useRef<string | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [apiResponse500, setApiResponse500] = useState(false);

  useEffect(() => {
    if (accounts.length === 0) {
      return;
    }

    const accountInfo = accounts[0];

    setToken(accountInfo.idToken ?? "");
    setUserEmail(accountInfo.username ?? "");
  }, [accounts]);

  // Formatação TimeStamp
  function getFormattedTimestamp() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  }

  // Retorna mensagem do bot (primeira mensagem e respostas)
  const fetchMessage = async (formData: FormData) => {
    if (!activedPlugin) {
      return;
    }

    setInputEnable(false);
    setIsLoading(true);

    try {
      const response = await axios.post(`${BACKEND_URL}/message`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${token}`,
        },
        timeout: 10000000,
      });

      const messageId = response.data["message_id"];
      const userOutput = response.data["user_output"];

      setSessionId(response.data["session_id"]);

      // ================================ ALTERNATIVE TO TYING METHOD ============================================

      const displayMessage = () => {
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            messageId: messageId,
            text: userOutput,
            language: selectedLanguage,
            files: [],
            images: [],
            sender: "bot",
            orch_config_id: pluginKeys.orch_config_id,
            orch_config_key: pluginKeys.orch_config_key,
          },
        ]);
        setInputEnable(true); // Re-enable input once the message is displayed.
        setIsLoading(false);

        // If the response indicates the end of the chat, set the end of chat state.
        if (response.data.end_chat === "END_CHAT") {
          setIsEndChat(true);
          return;
        }

        // isTypingRef.current = false;  // Mark the typing effect as finished (if used elsewhere).

        // No need to resolve a promise here as we're no longer using a promise for typing effect.
      };

      setInputEnable(false); // Disable input while the message is being processed.
      displayMessage(); // Call to display the message without typing effect.

      // ================================ ALTERNATIVE TO TYING METHOD ============================================ //

      // ========================== REMOVE TYPING EFFECT =======================================

      // let currentMessage = '';
      // let index = 0;
      // const typingEffect = () => {
      //     setIsLoading(false);
      //     setInputEnable(false);
      //     if (index < apiResponse.length) {
      //         currentMessage += apiResponse[index];
      //         setMessages(prevMessages => [
      //             ...prevMessages.slice(0, -1),
      //             { text: currentMessage, files: [], images: [], sender: 'bot' },
      //         ]);
      //         index++;
      //         setTimeout(typingEffect, 5);
      //     } else {
      //         setInputEnable(true);
      //         if (response.data.end_chat === "END_CHAT") {
      //             setIsEndChat(true);
      //             return;
      //         }
      //     }
      // };
      // setMessages(prevMessages => [
      //     ...prevMessages,
      //     { text: '', files: [], images: [], sender: 'bot' },
      // ]);
      // setInputEnable(false);
      // typingEffect();

      // ========================== REMOVE TYPING EFFECT =======================================

      if (response.data.authentication === "AUTHENTICATION_FAILED") {
        setIsSessionExpired(true);
        return;
      }
      if (response.data.session === "SESSION_EXPIRED") {
        setIsSessionExpired(true);
        return;
      }
    } catch (error) {
      const axiosError = error as import('axios').AxiosError;
      if (axiosError.response && axiosError.response.status === 401) {
        setIsUnauthorized(true);
      }
      if (axiosError.response && axiosError.response.status === 500) {
        setApiResponse500(true);
      }
      setIsLoading(false);
      setInputEnable(true);
      console.error("Failed to fetch message:", error);
    }
  };

  // Envio da mensagem
  const handleSend = async () => {
    if (!inputText.trim()) {
      return;
    }

    const formData = new FormData();

    formData.append("user_input", inputText || "");
    formData.append("user_email", userEmail);
    formData.append("timestamp", getFormattedTimestamp());
    formData.append("session_id", sessionId);
    formData.append("token", token);
    formData.append("language", selectedLanguage);
    formData.append("body", "");
    formData.append(
      "orch_config_id",
      activedPlugin?.PluginKeys.orch_config_id || ""
    );
    formData.append(
      "orch_config_key",
      activedPlugin?.PluginKeys.orch_config_key || ""
    );

    // Add files directly as File objects
    if (uploadedFiles.length > 0) {
      uploadedFiles.forEach((file) => formData.append("files", file));
    }
    // Add images as File objects (which is a Blob type)
    if (uploadedImages.length > 0) {
      uploadedImages.forEach((image) => formData.append("images", image)); // Appending the File object (image)
    }

    // Update chat messages
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        messageId: "",
        text: inputText,
        files: uploadedFiles,
        images: imagePreviews,
        sender: "user",
        orch_config_id: activedPlugin?.PluginKeys.orch_config_id,
        orch_config_key: activedPlugin?.PluginKeys.orch_config_key,
      },
    ]);

    setInputText("");
    setUploadedFiles([]);
    setUploadedImages([]);
    setImagePreviews([]);
    setInputEnable(false);
    await fetchMessage(formData);
  };

  // Function to get the correct Azure voice for the selected language
  const getAzureVoice = (language: string) => {
    console.log("🗣️ getAzureVoice", language);
    return voices[language] || "en-US-JennyNeural"; // Default to English if not found
  };

  // Synthesizes text to audio using Azure Speech Services. Returns a Promise that resolves with a blob URL of the audio.
  const synthesizeTextToAudio = (text: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      try {
        // Create speech configuration with your subscription key and region.
        const speechConfig = sdk.SpeechConfig.fromEndpoint(
          new URL(speechEndpoint),
          speechKey
        );
        speechConfig.speechSynthesisVoiceName = getAzureVoice(selectedLanguage);
        // Instead of playing directly, we use a push stream to capture audio data.
        const pushStream = sdk.AudioOutputStream.createPullStream();
        const audioConfig = sdk.AudioConfig.fromStreamOutput(pushStream);
        const synthesizer = new sdk.SpeechSynthesizer(
          speechConfig,
          audioConfig
        );
        synthesizer.speakTextAsync(
          text,
          (result) => {
            if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
              // result.audioData is a Uint8Array containing the WAV audio.
              const audioData = result.audioData;
              // Create a Blob from the audio data.
              const blob = new Blob([audioData], { type: "audio/wav" });
              const audioUrl = URL.createObjectURL(blob);
              synthesizer.close();
              resolve(audioUrl);
            } else {
              synthesizer.close();
              reject(new Error(result.errorDetails || "Synthesis error"));
            }
          },
          (error) => {
            synthesizer.close();
            reject(error);
          }
        );
      } catch (error) {
        reject(error);
      }
    });
  };
  // Play Chatbot Response
  // Using Azure Speech Services that enables text-to-speech
  // Implementations: Play changes the button to pause. Clicking pause stops playback. Clicking a new message stops any current audio. When audio ends, button resets.
  const playChatbotResponse = async (
    chatbotResponse: string,
    messageId: string
  ) => {
    console.log("💡 Entered playChatbotResponse with values:");
    console.log("chatbotResponse:", chatbotResponse);
    console.log("speechKey:", speechKey);
    console.log("speechEndpoint:", speechEndpoint);
    if (!chatbotResponse || !speechKey || !speechEndpoint) {
      console.warn("🚫 Missing chatbotResponse, speechKey, or speechEndpoint");
      return;
    }
    console.log("✅ Passed initial checks");
    // If this message is already playing, then pause/stop it.
    if (currentPlayingMessageIdRef.current === messageId) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0; // reset playback
        console.log("🛑 Stoping audio.");
      }
      currentPlayingMessageIdRef.current = null;
      setPlayingMessageId(null);
      return;
    }
    // If another message is playing, stop it immediately.
    if (currentPlayingMessageIdRef.current && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      currentPlayingMessageIdRef.current = null;
      setPlayingMessageId(null);
      console.log("🛑 Stoping message to change audios.");
      console.log("🔄 Switching");
    }
    // Mark this message as currently playing.
    currentPlayingMessageIdRef.current = messageId;
    setPlayingMessageId(messageId);
    console.log("🔊 Audio playing.");
    try {
      // Get the audio URL from Azure Speech Services.
      const audioUrl = await synthesizeTextToAudio(chatbotResponse);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      // When audio ends, reset the playing state.
      audio.onended = () => {
        currentPlayingMessageIdRef.current = null;
        setPlayingMessageId(null);
        console.log("✅ Audio ended.");
      };
      // Start playback.
      await audio.play().catch((err) => {
        console.log("❌ Audio play error:", err);
        currentPlayingMessageIdRef.current = null;
        setPlayingMessageId(null);
      });
    } catch (error) {
      console.log("❌ Error synthesizing audio;", error);
      currentPlayingMessageIdRef.current = null;
      setPlayingMessageId(null);
    }
  };

  const [debouncedMessages] = useDebounce(messages, 500);
  useEffect(() => {
    if (debouncedMessages.length === 0) return;
    console.log("Beggining debounce useEffect");
    const lastMessage = debouncedMessages[debouncedMessages.length - 1];

    console.log("🔍 lastMessage:", lastMessage);

    // // Ensure the bot message is new & no duplicate playback
    // if (
    //     lastMessage.sender === "bot" &&
    //     lastMessage.text.trim() !== "" &&
    //     lastMessage.id !== undefined &&
    //     lastPlayedMessageRef.current !== lastMessage.id &&
    //     !isPlayingRef.current
    // ) {
    //     lastPlayedMessageRef.current = lastMessage.id;
    //     isPlayingRef.current = true;
    //     playChatbotResponse(lastMessage.text, lastMessage.id).finally(() => {
    //         isPlayingRef.current = false;
    //     });
    // }
    console.log("Finished debounce useEffect");
  }, [debouncedMessages]);

  //Seleção de ficheiros
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileArray = Array.from(files).filter(
        (file) => file.type !== "image/jpeg" && file.type !== "image/png"
      );
      setUploadedFiles((prevFiles) => [...prevFiles, ...fileArray]);
    }
  };

  //Seleção de imagens
  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const previews: string[] = [];
      const imageArray = Array.from(files).filter(
        (file) => file.type === "image/jpeg" || file.type === "image/png"
      );
      setUploadedImages((prevImages) => [...prevImages, ...imageArray]);
      // Generate unique previews
      imageArray.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (reader.result) {
            previews.push(reader.result as string);
            setImagePreviews((prevPreviews) => {
              const uniquePreviews = [...prevPreviews, ...previews].filter(
                (preview, index, self) => self.indexOf(preview) === index
              );
              return uniquePreviews;
            });
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  //Remover ficheiros selecionados antes do envio
  const removeFile = (index: number) => {
    setUploadedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  //Remover imagens selecionadas antes do envio
  const removeImage = (index: number) => {
    setUploadedImages((prevImages) => prevImages.filter((_, i) => i !== index));
    setImagePreviews((prevPreviews) =>
      prevPreviews.filter((_, i) => i !== index)
    );
  };

  const triggerFileInput = () => fileInputRef.current?.click();
  const triggerImageInput = () => imageInputRef.current?.click();

  // Get language data and selected language from context
  const { speechKey, speechEndpoint, voices, languageData } =
    useLanguageContext();
  // localStorage.setItem('language', 'en');

  // Extract text values from JSON
  const expiredText =
    languageData?.expiredText?.[selectedLanguage] || "Session Expired";
  const expiredSubText =
    languageData?.expiredSubText?.[selectedLanguage] ||
    "Update to begin new chat.";
  const endedText =
    languageData?.endedText?.[selectedLanguage] || "Session Ended";
  const endedSubText =
    languageData?.endedSubText?.[selectedLanguage] ||
    "Update to begin new chat.";
  const updateButton =
    languageData?.updateButton?.[selectedLanguage] || "Update";
  const chatPlaceholder =
    languageData?.chatPlaceholder?.[selectedLanguage] ||
    "Write your message...";

  // console.log("Language Data:", languageData); // Debugging
  // console.log("Selected Language:", selectedLanguage); // Debugging

  // useEffect(() => {
  //     if (languageData) {
  //         console.log("Available languages:", Object.keys(languageData));
  //     }
  // }, [languageData]);

  //  Valores defualt para as features configuráveis pelo json
  const [featuresStates, setFeaturesStates] = useState<FeatureStates>({
    enableFiles: true,
    enableImages: true,
    enableExpiredNotification: false,
    enableExpiredPopup: true,
    enableEndedNotification: true,
    enableEndedPopup: false,
    displayAgents: true,
    enableFeedback: true,
    enableAudio: true,
    enableLanguages: true,
    enableDarkMode: true,
    enableNewChat: true,
    pluginsTitleOption: true,
  });

  // Update das features com os valores alterados no json
  useEffect(() => {
    const updateFeaturesStates = async () => {
      try {
        const response = await fetch("/client.config.json");
        const data = await response.json();

        const features = data.enableFeatures;

        if (features) {
          setFeaturesStates({
            ...features,
          });
        }
      } catch (error) {
        console.error("Error fetching button states:", error);
      } finally {
        setIsConfigLoaded(true); // Mark as loaded
      }
    };

    updateFeaturesStates();
  }, []);

  // useEffect(() => {
  //     console.log("Language changed in ChatComponent:", selectedLanguage);
  // }, [selectedLanguage]);

  // Auto-scroll no campo de mensagens
  // Detect if the user is at the bottom
  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (!chatContainer) return;

    const handleScroll = () => {
      const isAtBottom =
        chatContainer.scrollHeight - chatContainer.scrollTop <=
        chatContainer.clientHeight + 10;
      setIsUserAtBottom(isAtBottom);
    };

    chatContainer.addEventListener("scroll", handleScroll);
    return () => chatContainer.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll only when user is at the bottom
  useEffect(() => {
    if (isUserAtBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Plugin ativo: append da mensagem ao formData e fetchMessage com esse formData
  useEffect(() => {
    // Only run if userEmail, token, and activedPlugin are set
    if (!userEmail || !activedPlugin) return;
    const formData = new FormData();
  formData.append("user_input", "FirstGreetingsofTheSession"); // First message text
    formData.append("body", "");
    formData.append("timestamp", getFormattedTimestamp());
    formData.append(
      "orch_config_id",
      activedPlugin?.PluginKeys.orch_config_id ?? ""
    );
    formData.append(
      "orch_config_key",
      activedPlugin?.PluginKeys.orch_config_key ?? ""
    );
    formData.append("user_email", userEmail);
    formData.append("session_id", sessionId);
    formData.append("language", selectedLanguage);
    fetchMessage(formData);

    console.log("Actived Plugin do useEffect do chatbot", formData);
    console.log("Session expired state at beginning", isSessionExpired);
    console.log("Chat ended state at beginning", isEndChat);
  }, [userEmail, activedPlugin]);

  // Desativar caixa de texto quando a sessão expira
  useEffect(() => {
    if (isSessionExpired) {
      setInputEnable(false); // Block the chat when the session expires
    }

    if (isEndChat) {
      setInputEnable(false); // Block the chat when the chat ends
    }
  }, [isEndChat, isSessionExpired]);

  //Pedido para verificar se a sessão ainda está válida
  const checkBackendSessionStatus = async () => {
    if (!activedPlugin) {
      return;
    }

    try {
      //session validation endpoint do backend
      activedPlugin.PluginHost = activedPlugin.PluginHost.startsWith("https")
        ? activedPlugin.PluginHost
        : activedPlugin.PluginHost.replace("http", "https");

      const url = activedPlugin.PluginHost.startsWith("https")
        ? activedPlugin.PluginHost
        : `https://${activedPlugin.PluginHost}`;

      const formData = new FormData();

      formData.append("timestamp", getFormattedTimestamp());
      formData.append("session_id", sessionId);
      formData.append("token", token);
      formData.append(
        "orch_config_id",
        activedPlugin?.PluginKeys.orch_config_id || ""
      );
      formData.append(
        "orch_config_key",
        activedPlugin?.PluginKeys.orch_config_key || ""
      );

      const response = await axios.post(url + "/message", formData, {
        headers: {
          mode: "no-cors",
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data === SessionType.EXPIRED) {
        setIsSessionExpired(true);
      }
    } catch (error) {
      console.error("Error on checking backend status:", error);
    }
  };

  //Executa a função acima de x em x tempo
  useEffect(() => {
    const intervalId = setInterval(
      () => {
        checkBackendSessionStatus();
      },
      10 * 60 * 1000
    ); // 10 minutes

    return () => clearInterval(intervalId);
  }, [activedPlugin, sessionId]);

  // useEffect(() => {
  //     const ws = new WebSocket("ws://127.0.0.1:8000/ws");
  //     ws.onopen = () => {
  //         console.log("Connected to WebSocket");
  //         setConnected(true);
  //     };
  //     ws.onmessage = (event) => {
  //         console.log("Message received:", event.data);
  //         setMessages((prevMessages) => [...prevMessages, event.data]);
  //     };
  //     ws.onclose = () => {
  //         console.log("WebSocket closed");
  //         setConnected(false);
  //         setTimeout(() => {
  //             setSocket(new WebSocket("ws://127.0.0.1:8000/ws")); // Attempt reconnection
  //         }, 3000);
  //     };
  //     ws.onerror = (error) => {
  //         console.error("WebSocket error:", error);
  //         ws.close();
  //     };
  //     setSocket(ws);
  //     return () => {
  //         ws.close();
  //     };
  // }, []);

  // This creates socket error and displays various messages
  // useEffect(() => {
  //     let counter = 0;
  //     const maxMessages = 6; // Set a limit to 6 messages from the agents
  //     const fakeWebSocket = setInterval(() => {
  //         if (counter >= maxMessages) {
  //             clearInterval(fakeWebSocket); // Stop after reaching the limit
  //         } else {
  //             const simulatedMessage: Message = {
  //                 sender: "websocket",
  //                 agent: `Agent ${counter % 3}`, // Simulating different agents
  //                 text: `Simulated message ${counter + 1} from Agent ${counter % 3}`,
  //                 files: [],
  //                 images: [],
  //             };
  //             setMessages((prev) => [...prev, simulatedMessage]);
  //             counter++;
  //         }
  //     }, 2000); // Simulates a message every 2 seconds
  //     return () => clearInterval(fakeWebSocket);
  // }, []);

  const websocketComp = featuresStates.displayAgents && (
    <div className="relative mb-4 w-full max-w-[725px] rounded-3xl bg-neutral-100 p-4 text-black dark:bg-neutral-900 dark:text-white">
      {/* Connection Status */}
      {/* <p className="pointer-events-none absolute left-4 top-4 text-sm">
              {connected ? "Connected ✅" : "Disconnected ❌"}
            </p> */}

      {/* Toggle Button */}
      <button
        onClick={() => setShowWebSockets((prev) => !prev)}
        className="absolute right-2 top-2 z-10 bg-transparent p-2 text-black dark:text-white"
      >
        {showWebSockets ? (
          <FiChevronUp className="h-6 w-6" />
        ) : (
          <FiChevronDown className="h-6 w-6" />
        )}
      </button>

      {/* WebSocket Messages */}
      {showWebSockets ? (
        <div className="mt-10">
          {messages.map(
            (message, index) =>
              message.sender === "websocket" && (
                <div key={index} className="mb-2 flex flex-row items-center">
                  <div className="pr-4 font-bold">{message.agent}</div>
                  <div className="rounded-md bg-neutral-50 p-2 dark:bg-neutral-950">
                    <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
                      {message.text}
                    </ReactMarkdown>
                  </div>
                </div>
              )
          )}
        </div>
      ) : (
        <div className="relative pr-8 text-right text-sm text-black dark:text-white">
          Show Websockets
        </div>
      )}
    </div>
  );

  if (isUnauthorized) {
    return (
      <div className="fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <div className="rounded-lg bg-white p-8 shadow-lg dark:bg-neutral-800 flex flex-col items-center">
          <h1 className="mb-6 text-3xl font-bold text-gray-400 dark:text-gray-200">
            Access Denied
          </h1>
          <p className="mb-4 text-lg text-gray-600 dark:text-gray-300">
            Your session has expired. Please log in again to continue.
          </p>
          <button
            className="mt-4 rounded-lg bg-gray-500 px-6 py-2 text-lg text-white hover:bg-gray-600 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-700"
            onClick={() => instance.logoutRedirect()}
          >
            Login
          </button>
        </div>
      </div>
    );
  }
  if (apiResponse500) {
    return (
      <div className="fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <div className="rounded-lg bg-white p-8 shadow-lg dark:bg-neutral-800 flex flex-col items-center">
          <h1 className="mb-6 text-3xl font-bold text-gray-400 dark:text-gray-200">
            Server Error
          </h1>
          <h2 className="mb-6 text-3xl text-gray-300 dark:text-gray-200">
            An unexpected error occurred
          </h2>
          <p className="mb-4 text-lg text-gray-600 dark:text-gray-300 text-center">
            Please refresh the page or try again later.<br />
            If the problem persists, please contact your IT department.
          </p>
          <button
            className="mt-4 rounded-lg bg-gray-500 px-6 py-2 text-lg text-white hover:bg-gray-600 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-700"
            onClick={() => instance.logoutRedirect()}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-lg bg-white dark:bg-neutral-800">
      {/* Scroll-bar do chat */}
      <div
        ref={chatContainerRef}
        className="h-0 flex-1 overflow-x-auto overflow-y-auto scroll-smooth p-6 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d0d0d0] [&::-webkit-scrollbar-thumb]:hover:bg-[#acabab] dark:[&::-webkit-scrollbar-thumb]:bg-[#414141] dark:[&::-webkit-scrollbar-thumb]:hover:bg-[#2a2a2a] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#d0d0d0]/20 dark:[&::-webkit-scrollbar-track]:bg-[#414141]/20 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2"
      >
        {/* Display dos plugins */}
        {/* {messages.length === 0 && activedPlugin === null && (pluginRequestData?.NumberOfPlugins ?? 0) > 1 && pluginRequestData?.PluginList.map((plugin, index) => {
                    return (
                        <div key={index} className="flex flex-row justify-center items-center">
                            <button onClick={() => {setActivedPlugin(plugin); setInputEnable(true)}} className="border border-[var(--client-color)] text-[var(--client-color)] dark:border-[var(--client-color-dark)] dark:text-[var(--client-color-dark)] rounded-lg p-4 text-lg text-center mb-4 mx-auto w-1/2">
                                {plugin.PluginTitle}
                            </button>
                        </div>
                    )
                })} */}
        {/* WebSocket Messages Container */}
        {/* {websocketComp} */}

        {/* Display non-websocket messages */}
        {/* Find the index of the first bot message */}
        {(() => {
          const firstBotIndex = messages.findIndex(m => m.sender === "bot");
          return messages.map((message: Message, index: number) =>
            message.sender !== "websocket" ? (
            <div
              key={index}
              className={`mb-4 ${message.sender === "user" ? "text-right" : "text-left"}`}
            >
              <div
                className={`inline-block rounded-3xl pb-2 pl-4 pr-4 pt-4 ${
                  message.sender === "user"
                    ? "bg-[var(--client-color)] text-white dark:bg-[var(--client-color-dark)]"
                    : "bg-neutral-200 text-black dark:bg-neutral-900 dark:text-white"
                }`}
              >
                <div className="markdown">
                  <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
                    {message.text}
                  </ReactMarkdown>
                </div>

                {/* Display sent images in chat area */}
                {message.images && message.images.length > 0 && (
                  <div>
                    {message.images.map((image, i: number) => (
                      <img
                        key={i}
                        src={image}
                        alt={`Uploaded Image ${i}`}
                        className="m-4 h-auto w-36 rounded-md bg-white p-2 dark:bg-neutral-800"
                      />
                    ))}
                  </div>
                )}

                {/* Display sent files in chat area */}
                {message.files && message.files.length > 0 && (
                  <div className="w-auto">
                    {message.files.map(
                      (file: { name: string; size: number }, i: number) => (
                        <div
                          key={i}
                          className="m-4 flex w-auto items-center space-x-2 rounded-md bg-white p-2 dark:bg-neutral-800"
                        >
                          <span className="text-sm text-black dark:text-white">
                            {file.name}
                          </span>
                          <span className="text-xs text-neutral-800 dark:text-neutral-300">
                            {file.size} bytes
                          </span>
                        </div>
                      )
                    )}
                  </div>
                )}
                {/* Buttons for each message: Like, Dislike and Audio*/}
                {message.text &&
                  !(index === messages.length - 1 && !inputEnable) && (
                    <div
                      key={message.messageId}
                      className={`flex ${message.sender === "user" ? "hidden" : "justify-start"}`}
                    >
                      {/* Feedback buttons: hide for first bot message only */}
                      {featuresStates.enableFeedback && message.sender === "bot" && index !== firstBotIndex && (
                        <FeedbackComponent
                          sessionId={sessionId}
                          message={message}
                          userEmail={userEmail}
                          token={token}
                        />
                      )}
                      {/* Play audio button */}
                      {featuresStates.enableAudio && (
                        <div>
                          <button
                            onClick={() => {
                              console.log(
                                "🎵 Play/Pause - message.id onClick:",
                                message.messageId
                              );
                              playChatbotResponse(
                                message.text,
                                message.messageId!
                              );
                            }}
                            className="flex items-center justify-center rounded-full w-5 h-5 mb-2 
                                    bg-black dark:bg-white text-neutral-200 dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-300"
                          >
                            {playingMessageId === message.messageId ? (
                              <FaPause className="w-[10px] h-[10px] ml-[1px]" />
                            ) : (
                              <FaPlay className="w-[10px] h-[10px] ml-[1px]" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
              </div>
            </div>
          ) : null
          );
        })()}

        {/* 3 dots loading massage box */}
        {isLoading && (
          <div className="mb-4 text-left">
            <div className="inline-block rounded-3xl bg-neutral-200 p-4 text-black dark:bg-neutral-700 dark:text-white">
              <div className="flex items-center">
                <div className="mr-2 h-4 w-4 animate-pulse rounded-full bg-neutral-300"></div>
                <div className="mr-2 h-4 w-4 animate-pulse rounded-full bg-neutral-300"></div>
                <div className="h-4 w-4 animate-pulse rounded-full bg-neutral-300"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="h-auto rounded-lg bg-white p-4 dark:bg-neutral-800">
        <div className="relative flex flex-col">
          {/* Session Expired Notification */}
          {isSessionExpired && featuresStates.enableExpiredNotification && (
            <div className="flex w-full items-center justify-center rounded-md border border-[var(--client-color)] bg-white p-4 text-center text-black">
              <div>
                <h2 className="mb-2 text-base font-semibold md:text-lg">
                  {expiredText}
                </h2>
                <p className="mb-2 text-xs md:text-sm">{expiredSubText}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="rounded-lg bg-[var(--client-color)] px-4 py-2 text-xs text-white md:text-sm"
                >
                  {updateButton}
                </button>
              </div>
            </div>
          )}

          {/* Chat Ended Notification */}
          {isEndChat && featuresStates.enableEndedNotification && (
            <div className="flex w-full items-center justify-center rounded-md border border-[var(--client-color)] bg-white p-4 text-center text-black">
              <div>
                <h2 className="mb-2 text-base font-semibold md:text-lg">
                  {endedText}
                </h2>
                <p className="mb-2 text-xs md:text-sm">{endedSubText}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="rounded-lg bg-[var(--client-color)] px-4 py-2 text-xs text-white md:text-sm"
                >
                  {updateButton}
                </button>
              </div>
            </div>
          )}

          {/* Input Area */}
          {isConfigLoaded && (
            <div className="relative flex">
              {inputEnable ? (
                // When inputEnable is true
                <div className="relative h-auto w-full resize-none overflow-auto rounded-3xl bg-neutral-100 pl-2 pr-2 pt-3 text-sm dark:bg-zinc-700 dark:text-white md:text-base">
                  <div className="flex w-full flex-row overflow-x-auto scroll-smooth [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-thumb]:hover:bg-neutral-500 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-800 dark:[&::-webkit-scrollbar-thumb]:hover:bg-neutral-900 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-neutral-400/40 dark:[&::-webkit-scrollbar-track]:bg-neutral-800/40 [&::-webkit-scrollbar]:h-2">
                    {uploadedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="relative mb-2 flex h-28 w-60 items-center justify-between p-2"
                      >
                        <div className="flex h-full w-full flex-row items-center gap-2 rounded-xl bg-white p-2 text-white dark:bg-neutral-800">
                          <FaFileAlt className="flex-shrink-0 text-6xl text-neutral-600 dark:text-white" />
                          <div className="flex w-full flex-col overflow-hidden text-left">
                            <span className="w-full truncate text-sm font-bold text-black dark:text-white">
                              {file.name}
                            </span>
                            <span className="text-xs text-neutral-800 dark:text-neutral-300">
                              {file.size} bytes
                            </span>
                          </div>
                        </div>
                        {/* Remove File button */}
                        <button
                          onClick={() => removeFile(index)}
                          className="absolute right-0 top-0 mr-0 mt-0 rounded-full border-4 border-neutral-100 bg-red-200 text-xl text-red-900 hover:text-red-950 dark:border-neutral-700 dark:bg-white"
                        >
                          <FiX />
                        </button>
                      </div>
                    ))}
                    {imagePreviews.map((image, index) => (
                      <div
                        key={index}
                        className="relative mb-2 flex h-28 w-28 flex-shrink-0 items-center justify-between p-2"
                      >
                        <img
                          src={image}
                          alt={`Uploaded ${index}`}
                          className="h-full w-full flex-shrink-0 rounded-xl object-cover"
                        />
                        {/* Remove Image button */}
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute right-0 top-0 mr-0 mt-0 rounded-full border-4 border-neutral-100 bg-red-200 text-xl text-red-900 hover:text-red-950 dark:border-neutral-700 dark:bg-white"
                        >
                          <FiX />
                        </button>
                      </div>
                    ))}
                  </div>
                  {/* Text area */}
                  <textarea
                    className="max-h-40 w-full resize-none overflow-auto scroll-smooth border-none bg-transparent p-2 text-sm focus:border-none focus:outline-none md:text-base [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d0d0d0] [&::-webkit-scrollbar-thumb]:hover:bg-[#acabab] dark:[&::-webkit-scrollbar-thumb]:bg-[#414141] dark:[&::-webkit-scrollbar-thumb]:hover:bg-[#2a2a2a] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#d0d0d0]/20 dark:[&::-webkit-scrollbar-track]:bg-[#414141]/20 [&::-webkit-scrollbar]:w-2"
                    placeholder={chatPlaceholder}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault(); // Prevents creating a new line
                        handleSend();
                      }
                    }}
                    rows={1}
                    maxLength={350}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement; // Explicitly cast to HTMLTextAreaElement
                      target.style.height = "auto"; // Reset height to calculate new size
                      target.style.height = `${target.scrollHeight}px`; // Adjust height based on content
                    }}
                  />
                  <div className="flex flex-row items-center justify-between p-1">
                    <div className="m-0">
                      {/* File input and button */}
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        multiple
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                      />
                      {featuresStates.enableFiles && (
                        <button
                          className={`h-8 w-8 rounded-full text-black hover:bg-neutral-300 dark:text-white dark:hover:bg-neutral-500`}
                          onClick={triggerFileInput}
                        >
                          <FiFile className="h-5 w-8 text-2xl" />
                        </button>
                      )}
                      {/* Image input and button */}
                      <input
                        type="file"
                        ref={imageInputRef}
                        onChange={handleImageSelect}
                        multiple
                        className="hidden"
                        accept=".jpg,.jpeg,.png"
                      />
                      {featuresStates.enableImages && (
                        <button
                          className="h-8 w-8 rounded-full text-black hover:bg-neutral-300 dark:text-white dark:hover:bg-neutral-500"
                          onClick={triggerImageInput}
                        >
                          <FiImage className="h-5 w-8 text-2xl" />
                        </button>
                      )}
                      {/* Character counter */}
                      <div className="text-xs text-gray-400 dark:text-gray-500">
                        {inputText.length}/350
                      </div>
                    </div>
                    <div className="flex felx-row items-center gap-2 mb-1 mr-0">
                      {/* Character counter */}
                      {/* <div className="text-xs text-gray-400 dark:text-gray-500">
                        {inputText.length}/350
                      </div> */}
                      {/* Audio Processing Component */}
                      <AudioProcessing
                        inputText={inputText}
                        setInputText={setInputText}
                        setPlayingMessageId={setPlayingMessageId}
                        darkMode={darkMode}
                        selectedLanguage={selectedLanguage}
                      />
                      {/* Send button */}
                      <button
                        className="h-8 w-8 rounded-full bg-black text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300"
                        onClick={handleSend}
                      >
                        <FiSend className="m-0 h-5 w-7 rotate-45 rounded-full" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // When inputEnable is false
                <div className="h-auto w-full resize-none overflow-auto rounded-3xl bg-neutral-100 pl-2 pr-2 pt-3 text-sm dark:bg-zinc-700 dark:text-white md:text-base">
                  {/* Text area */}
                  <input
                    type="text"
                    className="max-h-40 w-full resize-none overflow-auto border-none bg-transparent p-2 text-sm focus:border-none focus:outline-none md:text-base"
                    placeholder={chatPlaceholder}
                    value={""}
                    disabled
                  />
                  <div className="mt-[6px] flex flex-row items-center justify-between p-1">
                    <div className="m-0">
                      {/* File button */}
                      {featuresStates.enableFiles && (
                        <button
                          className={`h-8 w-8 rounded-full text-black dark:text-white ${!inputEnable ? "cursor-not-allowed" : ""} `}
                          onClick={inputEnable ? triggerFileInput : undefined}
                          disabled={!inputEnable}
                        >
                          <FiFile className="h-5 w-8 text-2xl" />
                        </button>
                      )}
                      {/* Image button */}
                      {featuresStates.enableImages && (
                        <button
                          className={`h-8 w-8 rounded-full text-black dark:text-white ${!inputEnable ? "cursor-not-allowed" : ""} `}
                          onClick={inputEnable ? triggerFileInput : undefined}
                          disabled={!inputEnable}
                        >
                          <FiImage className="h-5 w-8 text-2xl" />
                        </button>
                      )}
                    </div>
                    <div>
                      {/* Send button */}
                      <button
                        className={`h-8 w-8 rounded-full bg-black text-white hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-300 ${!inputEnable ? "cursor-not-allowed" : ""} `}
                        onClick={inputEnable ? triggerFileInput : undefined}
                        disabled={!inputEnable}
                      >
                        <FiSlash className="mx-auto w-6 text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal pop-up for Session Expired */}
      <Modal
        isOpen={isSessionExpired && featuresStates.enableExpiredPopup}
        onRequestClose={() => window.location.reload()}
        className="flex h-screen items-center justify-center"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="rounded-lg bg-white p-6 text-center shadow-md">
          <h2 className="mb-4 text-xl font-semibold">{expiredText}</h2>
          <p className="mb-4">{expiredSubText}</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-[var(--client-color)] px-4 py-2 text-white"
          >
            {updateButton}
          </button>
        </div>
      </Modal>

      {/* Modal pop-up for Session Ended */}
      {/* <Modal
        isOpen={isEndChat && featuresStates.enableEndedPopup}
        onRequestClose={() => window.location.reload()}
        className="flex h-screen items-center justify-center"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="h-32 w-52 rounded-lg bg-white p-4 text-center shadow-md md:h-40 md:w-60">
          <h2 className="mb-4 text-xl font-semibold">{endedText}</h2>
          <p className="mb-4">{endedSubText}</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-[var(--client-color)] px-4 py-2 text-xs text-white md:text-sm"
          >
            {updateButton}
          </button>
        </div>
      </Modal> */}
    </div>
  );
}

export default ChatComponent;
