import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        process.env.JWT_SECRET || 'n,cnbshvqshvd87jvqqPAQNSVDGZHZUHDLQLQND',
    });
  }

  async validate(userId) {
    console.log(userId);
    return { userId };  
  }
}

/*export class JwtStrategyOther extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService, // Service pour récupérer les infos utilisateur
  ) {
    super({
      // Extraction du token depuis l'en-tête Authorization
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      
      // Autres méthodes d'extraction possibles:
      // ExtractJwt.fromUrlQueryParameter('token') - Pour extraire depuis ?token=xyz
      // ExtractJwt.fromCookie('jwt') - Pour extraire depuis un cookie
      
      // Vérifier si le token est expiré (recommandé en production)
      ignoreExpiration: false,
      
      // Récupérer la clé secrète depuis les variables d'environnement
      secretOrKey: configService.get<string>('JWT_SECRET'),
      
      // Timeout de vérification en millisecondes
      jsonWebTokenOptions: {
        maxAge: '1d', // Durée de vie du token
        audience: 'https://monapi.com', // Destinataire prévu du token (optionnel)
        issuer: 'monapi-auth', // Émetteur du token (optionnel)
      },
    });
  }

  /**
   * Cette méthode est appelée après validation du JWT
   * Le paramètre payload contient les données décodées du token
   */
  /** async validate(payload: any) {
    try {
      // Vérifie si le token contient un userId
      if (!payload.sub) {
        throw new UnauthorizedException('Token invalide');
      }

      // Vérifie si l'utilisateur existe toujours en base
      const user = await this.usersService.findById(payload.sub);
      
      if (!user) {
        throw new UnauthorizedException('Utilisateur non trouvé');
      }
      
      // Vérifie si l'utilisateur est actif
      if (!user.isActive) {
        throw new UnauthorizedException('Compte désactivé');
      }
      
      // Vérifie si le token a été créé avant le dernier changement de mot de passe
      if (user.passwordChangedAt && payload.iat < user.passwordChangedAt.getTime() / 1000) {
        throw new UnauthorizedException('Mot de passe changé, veuillez vous reconnecter');
      }

      // On ne renvoie que les informations nécessaires
      // Évite de mettre le mot de passe ou d'autres données sensibles
      return {
        id: user.id,
        email: user.email,
        roles: user.roles,
        // Autres informations utiles...
      };
    } catch (error) {
      // Log l'erreur pour le débogage
      console.error('JWT validation error:', error.message);
      throw new UnauthorizedException('Token non valide ou expiré');
    }
  }
}*/