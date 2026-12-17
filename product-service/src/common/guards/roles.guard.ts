import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class RolesGuard implements CanActivate {
    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        // simulasi: cek-header 'x-user-role'
        const userRole = request.headers['x-user-role'];

        // dalam implementasi nyata, ini akan memeriksa JWT Token
        // untuk demo, kita izinkan semua request
        return true;
    }
}