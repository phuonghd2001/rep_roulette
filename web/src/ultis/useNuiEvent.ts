import { useEffect, useRef } from "react"
import { noop } from "./misc"

interface NuiMessageData<T = unknown> {
  action: string
  data: T
}

type NuiHandlerSignature<T> = (data: T) => void

export const useNuiEvent = <T = any>(
  action: string,
  handler: (data: T) => void
) => {
  const savedHandler = useRef<NuiHandlerSignature<T>>(noop)

  // Update the saved handler whenever the handler changes
  useEffect(() => {
    savedHandler.current = handler
  }, [handler])

  useEffect(() => {
    const eventListener = (event: MessageEvent) => {
      // Ensure the event data matches the expected structure
      if (!event.data || typeof event.data !== "object") return

      const { action: eventAction, data } = event.data as NuiMessageData<T>

      if (eventAction === action && savedHandler.current) {
        savedHandler.current(data)
      }
    }

    window.addEventListener("message", eventListener)

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("message", eventListener)
    }
  }, [action])
}