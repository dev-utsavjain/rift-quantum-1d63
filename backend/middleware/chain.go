package middleware

import "net/http"

func Chain(h http.Handler) http.Handler {
	h = CORSMiddleware(h)
	h = ErrorHandlingMiddleware(h)
	h = LoggingMiddleware(h)
	return h
}
