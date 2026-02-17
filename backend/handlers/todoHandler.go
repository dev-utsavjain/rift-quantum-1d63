package handlers

import (
	"encoding/json"
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

func GetTodos(w http.ResponseWriter, r *http.Request) {
	var todos []models.Todo
	if err := db.DB.Find(&todos).Error; err != nil {
		utils.SendError(w, "Failed to fetch todos", http.StatusInternalServerError)
		return
	}
	utils.SendSuccess(w, todos)
}

func CreateTodo(w http.ResponseWriter, r *http.Request) {
	var req views.CreateTodoRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if utils.IsEmpty(req.Text) {
		utils.SendError(w, "Text is required", http.StatusBadRequest)
		return
	}

	todo := models.Todo{
		Text:      req.Text,
		Completed: false,
	}

	if err := db.DB.Create(&todo).Error; err != nil {
		utils.SendError(w, "Failed to create todo", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, todo)
}

func UpdateTodo(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id == "" {
		utils.SendError(w, "ID is required", http.StatusBadRequest)
		return
	}

	var req views.UpdateTodoRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	var todo models.Todo
	if err := db.DB.Where("id = ?", id).First(&todo).Error; err != nil {
		utils.SendError(w, "Todo not found", http.StatusNotFound)
		return
	}

	updates := map[string]interface{}{}
	if req.Text != nil {
		updates["text"] = *req.Text
	}
	if req.Completed != nil {
		updates["completed"] = *req.Completed
	}

	if len(updates) == 0 {
		utils.SendError(w, "No fields to update", http.StatusBadRequest)
		return
	}

	if err := db.DB.Model(&todo).Updates(updates).Error; err != nil {
		utils.SendError(w, "Failed to update todo", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, todo)
}

func DeleteTodo(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id == "" {
		utils.SendError(w, "ID is required", http.StatusBadRequest)
		return
	}

	var todo models.Todo
	if err := db.DB.Where("id = ?", id).First(&todo).Error; err != nil {
		utils.SendError(w, "Todo not found", http.StatusNotFound)
		return
	}

	if err := db.DB.Delete(&todo).Error; err != nil {
		utils.SendError(w, "Failed to delete todo", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, map[string]interface{}{"message": "Todo deleted successfully"})
}
