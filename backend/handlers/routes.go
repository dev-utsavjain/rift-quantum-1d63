package handlers

import "net/http"

// RegisterRoutes registers all generated API routes
func RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/todos", GetTodos)
	mux.HandleFunc("POST /api/todos", CreateTodo)
	mux.HandleFunc("PUT /api/todos/{id}", UpdateTodo)
	mux.HandleFunc("DELETE /api/todos/{id}", DeleteTodo)
}
