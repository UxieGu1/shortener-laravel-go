package routes

import (
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/links"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", links.Index)
	route.Get("/{code}", links.Redirect)
	route.Post("/links", links.StoreWeb)


	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
